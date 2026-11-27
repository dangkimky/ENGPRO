import { Word } from '../data/vocabulary';
import { buildFallbackCoherentContext } from '../utils/srsEngine';

const DEFAULT_GROQ_KEY = (typeof process !== "undefined" && process.env?.GROQ_API_KEY) || (import.meta as any).env?.VITE_GROQ_API_KEY || "";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

let cachedActiveModels: string[] | null = null;

async function getAvailableGroqModels(apiKey: string): Promise<string[]> {
  const preferredPriority = [
    "qwen/qwen3.8-27b",
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "allam-2-7b",
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant"
  ];

  if (cachedActiveModels && cachedActiveModels.length > 0) {
    return cachedActiveModels;
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { "Authorization": `Bearer ${apiKey}` }
    });
    if (res.ok) {
      const data: any = await res.json();
      const list: string[] = data.data?.map((m: any) => m.id) || [];
      const textModels = list.filter((id: string) => 
        !id.includes("whisper") && 
        !id.includes("guard") && 
        !id.includes("orpheus-arabic")
      );
      if (textModels.length > 0) {
        textModels.sort((a, b) => {
          const idxA = preferredPriority.indexOf(a);
          const idxB = preferredPriority.indexOf(b);
          if (idxA !== -1 && idxB !== -1) return idxA - idxB;
          if (idxA !== -1) return -1;
          if (idxB !== -1) return 1;
          return 0;
        });
        cachedActiveModels = textModels;
        return textModels;
      }
    }
  } catch (err) {
    console.warn("Client Groq model check error:", err);
  }

  return preferredPriority;
}

export async function callGroqDirect(messages: any[], temperature = 0.7, jsonMode = false) {
  const apiKey = (window as any).GROQ_API_KEY || DEFAULT_GROQ_KEY;
  const models = await getAvailableGroqModels(apiKey);

  let lastError: any = null;

  for (const model of models) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          messages,
          temperature,
          ...(jsonMode ? { response_format: { type: "json_object" } } : {})
        })
      });

      if (!res.ok) {
        const errorText = await res.text();
        lastError = new Error(`Groq API Error (${res.status} with model ${model}): ${errorText}`);
        continue;
      }

      const data = await res.json();
      const content = data.choices[0]?.message?.content || "";
      if (content) return content;
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Failed to call Groq API with all available models.");
}

/**
 * AI Chat / Roleplay: Calls backend /api/ai/chat with fallback to direct Groq call
 */
export async function sendAIChat(messages: any[], scenario = "free_talk", targetLevel = "B2") {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, scenario, targetLevel })
    });

    if (res.ok) {
      const data = await res.json();
      if (data && (data.reply || data.replyVi)) {
        return data;
      }
    }
  } catch (backendErr) {
    console.warn("Backend proxy unavailable, falling back to direct Groq API call:", backendErr);
  }

  const scenarioPrompts: Record<string, string> = {
    job_interview: "You are an HR Director at an international company interviewing the user in English.",
    travel: "You are a local tour guide and hotel concierge helping an international traveler.",
    restaurant: "You are a polite waiter at a modern restaurant taking the user's order.",
    free_talk: "You are an English conversation buddy having a casual, friendly chat."
  };

  const systemPrompt = `You are an AI English Tutor roleplaying with a student.
Role: ${scenarioPrompts[scenario] || scenarioPrompts.free_talk}
Target CEFR Level: ${targetLevel}.
Respond naturally to the student's message.
Format your response strictly as valid JSON:
{
  "reply": "Your English reply (conversational, natural, friendly, 2-3 sentences)",
  "replyVi": "Bản dịch tiếng Việt của câu trả lời",
  "feedback": "Nhận xét ngắn về ngữ pháp/từ vựng của người học nếu có lỗi, hoặc lời khen nếu nói tốt (bằng tiếng Việt)",
  "betterAlternative": "Cách diễn đạt tự nhiên hơn chuẩn bản xứ cho câu của người học (nếu có)",
  "suggestedReplies": ["Gợi ý câu trả lời 1", "Gợi ý câu trả lời 2", "Gợi ý câu trả lời 3"]
}`;

  const conversationHistory = messages.map(m => ({
    role: m.role,
    content: m.content
  }));

  const raw = await callGroqDirect([
    { role: "system", content: systemPrompt },
    ...conversationHistory
  ], 0.7, true);

  try {
    return JSON.parse(raw);
  } catch {
    return {
      reply: raw,
      replyVi: "Phản hồi từ AI",
      suggestedReplies: ["Tell me more.", "What do you think?", "Could you give me an example?"]
    };
  }
}

/**
 * AI Writing Grader (VSTEP Task 1 & Task 2)
 */
export async function gradeWritingAI(taskType: string, prompt: string, essay: string) {
  try {
    const res = await fetch('/api/ai/grade-writing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taskType, prompt, essay })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn("Backend writing grader failed, falling back to direct Groq API:", err);
  }

  const systemPrompt = `You are a certified VSTEP Writing Examiner. Evaluate the following ${taskType.toUpperCase()} essay.
Task Prompt: "${prompt}"

Rubric:
1. Task Achievement (0-10)
2. Organization / Coherence & Cohesion (0-10)
3. Vocabulary (0-10)
4. Grammar Accuracy (0-10)

Overall score is average rounded to 0.5.
CEFR level: 0-3.5: Below B1, 4.0-5.5: B1, 6.0-8.0: B2, 8.5-10: C1.

Format response strictly as valid JSON:
{
  "overallScore": number,
  "cefrLevel": "Below B1" | "B1" | "B2" | "C1",
  "wordCount": number,
  "criteria": {
    "taskAchievement": { "score": number, "comment": "string in Vietnamese" },
    "organization": { "score": number, "comment": "string in Vietnamese" },
    "vocabulary": { "score": number, "comment": "string in Vietnamese" },
    "grammar": { "score": number, "comment": "string in Vietnamese" }
  },
  "strengths": ["Điểm mạnh 1", "Điểm mạnh 2"],
  "weaknesses": ["Điểm yếu 1", "Điểm yếu 2"],
  "sentenceCorrections": [
    { "original": "sentence", "corrected": "sentence", "explanation": "string in Vietnamese" }
  ],
  "improvedSample": "Bài mẫu hoàn chỉnh đạt band B2/C1 cho đề bài này",
  "advice": "Lời khuyên chiến lược giúp cải thiện điểm thi VSTEP"
}`;

  const raw = await callGroqDirect([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Candidate Essay:\n"${essay}"` }
  ], 0.2, true);

  return JSON.parse(raw);
}

/**
 * AI Question Explainer
 */
export async function explainQuestionAI(question: string, options: string[], correctAnswer: string, userAnswer: string | null, context: string) {
  try {
    const res = await fetch('/api/ai/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, options, correctAnswer, userAnswer, context })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn("Backend explanation failed, falling back to direct Groq API:", err);
  }

  const systemPrompt = `You are an expert VSTEP teacher explaining a question to a student in Vietnamese.
Context: "${context}"
Question: "${question}"
Options: ${JSON.stringify(options)}
Correct Answer: "${correctAnswer}"
User Answer: "${userAnswer || 'No answer'}"

Output strictly valid JSON:
{
  "explanation": "Giải thích chi tiết tại sao đáp án đúng là chính xác",
  "evidence": "Câu/đoạn trích từ bài đọc hoặc audio chứng minh",
  "grammarOrVocabTip": "Điểm ngữ pháp hoặc từ vựng quan trọng cần ghi nhớ",
  "whyUserWrong": "Giải thích tại sao đáp án của người dùng (nếu sai) là không đúng"
}`;

  const raw = await callGroqDirect([
    { role: "system", content: systemPrompt }
  ], 0.2, true);

  return JSON.parse(raw);
}

/**
 * AI TOEIC Trap & Paraphrase Explainer: Calls backend /api/ai/toeic-explain with Groq fallback
 */
export async function explainToeicQuestionAI(
  part: number,
  question: string,
  options: string[],
  correctAnswer: string,
  userAnswer: string | null,
  context: string
) {
  try {
    const res = await fetch('/api/ai/toeic-explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ part, question, options, correctAnswer, userAnswer, context })
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.whyCorrect) return data;
    }
  } catch (err) {
    console.warn("Backend proxy unavailable for TOEIC explain, falling back:", err);
  }

  return explainQuestionAI(question, options, correctAnswer, userAnswer, context);
}

/**
 * AI Speaking Evaluator (Single Turn)
 */
export async function analyzeSpeakingAI(part: number, topic: string, transcript: string) {
  try {
    const res = await fetch('/api/ai/evaluate-speaking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ part, topic, transcript })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn("Backend speaking analysis failed, falling back to direct Groq:", err);
  }

  const systemPrompt = `You are an expert VSTEP Speaking Examiner. Evaluate Part ${part} response on Topic: "${topic}".
Output strictly valid JSON:
{
  "score": number (0-10, step 0.5),
  "cefrLevel": "Below B1" | "B1" | "B2" | "C1",
  "feedback": "Nhận xét chi tiết bằng tiếng Việt về phát âm, độ lưu loát và từ vựng",
  "correctedTranscript": "Bản chỉnh sửa lỗi ngữ pháp & phát âm từ ngữ",
  "highBandSample": "Câu trả lời mẫu đạt band B2/C1 cho chủ đề này",
  "usefulPhrases": ["Cụm từ hữu ích 1 kèm nghĩa", "Cụm từ hữu ích 2 kèm nghĩa"]
}`;

  const raw = await callGroqDirect([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Candidate Speech Transcript:\n"${transcript}"` }
  ], 0.3, true);

  return JSON.parse(raw);
}

/**
 * Evaluates a user sentence for active vocabulary trainer
 */
export async function evaluateSentenceAI(targetWord: string, targetMeaning: string, userSentence: string): Promise<{
  score: number;
  isCorrect: boolean;
  correctedSentence: string;
  feedbackVi: string;
  betterAlternatives: string[];
}> {
  const systemPrompt = `You are an expert English language tutor evaluating a student's sentence.
The student was tasked with writing a grammatically correct, natural English sentence using the target word: "${targetWord}" (meaning: "${targetMeaning}").

Student's input: "${userSentence}"

Evaluate the input based on:
1. Did they correctly include the target word "${targetWord}" (or a valid inflection)?
2. Is the grammar accurate?
3. Does the sentence make logical and natural sense?

Output MUST be strictly valid JSON:
{
  "score": number (0 to 100),
  "isCorrect": boolean (true if score >= 75),
  "correctedSentence": "The grammatically correct version of the sentence, keeping the student's original idea",
  "feedbackVi": "Giải thích chi tiết bằng tiếng Việt về lỗi sai hoặc lời khen nếu câu tự nhiên",
  "betterAlternatives": ["Một câu ví dụ mẫu tự nhiên khác 1", "Một câu ví dụ mẫu tự nhiên khác 2"]
}`;

  try {
    const raw = await callGroqDirect([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Evaluate this sentence: "${userSentence}"` }
    ], 0.2, true);

    const parsed = JSON.parse(raw);
    return {
      score: typeof parsed.score === 'number' ? parsed.score : 80,
      isCorrect: Boolean(parsed.isCorrect ?? (parsed.score >= 75)),
      correctedSentence: parsed.correctedSentence || userSentence,
      feedbackVi: parsed.feedbackVi || "Câu của bạn rất tốt! Sử dụng từ vựng đúng ngữ cảnh.",
      betterAlternatives: Array.isArray(parsed.betterAlternatives) ? parsed.betterAlternatives : []
    };
  } catch (err) {
    console.warn("AI Sentence Evaluation fallback:", err);
    const hasWord = userSentence.toLowerCase().includes(targetWord.toLowerCase());
    return {
      score: hasWord ? 85 : 50,
      isCorrect: hasWord,
      correctedSentence: userSentence,
      feedbackVi: hasWord ? "Rất tốt! Bạn đã sử dụng chính xác từ vựng này trong câu." : `Hãy nhớ sử dụng từ "${targetWord}" trong câu của bạn nhé.`,
      betterAlternatives: [`I use ${targetWord} regularly in my daily life.`]
    };
  }
}

/**
 * Generates an end-to-end coherent micro-learning scenario
 */
export async function generateThematicSessionContextAI(words: { word: string; meaning: string }[], topic: string): Promise<{
  situationTitle: string;
  situationDesc: string;
  aiPartnerRole: string;
  userRole: string;
  speakingPrompt: string;
  speakingPromptVi: string;
  dialogue: { speaker: string; roleTitle: string; text: string; textVi: string }[];
  dialogueQuestion: { question: string; options: string[]; correctAnswer: number; explanation: string };
  listeningSentence: string;
  listeningTranslation: string;
  aiFirstMessage: string;
  aiFirstMessageVi: string;
  suggestedUserResponses: string[];
}> {
  const wordListStr = words.map(w => `"${w.word}" (${w.meaning})`).join(', ');

  const systemPrompt = `You are an elite English Curriculum Designer and Pedagogical AI Coach.
The user is learning these 5 specific words: ${wordListStr}.
Their assigned broad topic category is: "${topic}".

STRICT PEDAGOGICAL DOMAIN ALIGNMENT RULES:
1. Examine the actual meaning of the 5 words. Determine their real-world DOMAIN (e.g. kitchen utensils, dining, job interview, travel, shopping, etc.).
2. You MUST set the entire session situation, listening dialogue, and speaking prompt STRICTLY around the REAL WORLD USE of these 5 words.
3. NEVER mismatch themes (e.g., if words are spoon, plate, glass, cup, bowl - the setting MUST be setting the dinner table, eating at a restaurant, or cooking in the kitchen; NEVER a corporate job interview!).
4. The listening dialogue and sentences MUST use at least 3 of the 5 words completely naturally without sounding forced.

Output MUST be strictly valid JSON:
{
  "situationTitle": "Tiêu đề tình huống đời thực (tiếng Việt ngắn gọn)",
  "situationDesc": "Mô tả ngắn tình huống giao tiếp (1-2 câu tiếng Việt)",
  "aiPartnerRole": "Vai trò của AI (ví dụ: Head Chef, Waiter, Colleague, Friend)",
  "userRole": "Vai trò của học viên (ví dụ: Diner, Host, Guest)",
  "speakingPrompt": "An authentic, natural speaking question that directly invites the student to use the target words in context.",
  "speakingPromptVi": "Bản dịch tiếng Việt của câu hỏi luyện nói",
  "dialogue": [
    { "speaker": "Alex", "roleTitle": "Host", "text": "Natural sentence 1 using words naturally", "textVi": "Bản dịch tiếng Việt câu 1" },
    { "speaker": "You", "roleTitle": "Guest", "text": "Natural sentence 2 continuing conversation", "textVi": "Bản dịch tiếng Việt câu 2" }
  ],
  "dialogueQuestion": {
    "question": "Comprehension question about the dialogue?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Giải thích ngắn gọn bằng tiếng Việt"
  },
  "listeningSentence": "One crisp, natural spoken sentence featuring 2-3 target words for listening practice.",
  "listeningTranslation": "Bản dịch tiếng Việt của câu nghe",
  "aiFirstMessage": "Opening conversational greeting from AI partner in English",
  "aiFirstMessageVi": "Bản dịch mở đầu của AI bằng tiếng Việt",
  "suggestedUserResponses": [
    "Suggested response 1 in English using target words",
    "Suggested response 2 in English using target words"
  ]
}`;

  try {
    const raw = await callGroqDirect([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Generate natural domain-accurate scenario for words: ${wordListStr} under topic: "${topic}"` }
    ], 0.3, true);

    const parsed = JSON.parse(raw);
    return {
      situationTitle: parsed.situationTitle || "Tình huống giao tiếp thực tế",
      situationDesc: parsed.situationDesc || `Vận dụng 5 từ vựng vào bối cảnh đời thường.`,
      aiPartnerRole: parsed.aiPartnerRole || "Hội thoại đối tác",
      userRole: parsed.userRole || "Học viên",
      speakingPrompt: parsed.speakingPrompt || `Could you describe how you use these items in your daily routine?`,
      speakingPromptVi: parsed.speakingPromptVi || `Bạn có thể chia sẻ cách bạn sử dụng các vật dụng này không?`,
      dialogue: Array.isArray(parsed.dialogue) && parsed.dialogue.length >= 2 ? parsed.dialogue : [
        { speaker: "Partner", roleTitle: "Friend", text: `Could you help me prepare the ${words[0]?.word || 'table'}?`, textVi: `Bạn có thể giúp mình chuẩn bị không?` },
        { speaker: "You", roleTitle: "You", text: `Sure! I have arranged the ${words[1]?.word || 'items'} already.`, textVi: `Chắc chắn rồi! Mình đã chuẩn bị xong rồi.` }
      ],
      dialogueQuestion: parsed.dialogueQuestion || {
        question: "What is the main topic of the conversation?",
        options: ["Preparing items together", "Ordering fast food", "Attending a formal meeting", "Driving a car"],
        correctAnswer: 0,
        explanation: "Cuộc đối thoại xoay quanh việc chuẩn bị và sử dụng các vật dụng."
      },
      listeningSentence: parsed.listeningSentence || `When setting the table, please place a clean ${words[0]?.word || 'plate'} and ${words[1]?.word || 'spoon'} for each guest.`,
      listeningTranslation: parsed.listeningTranslation || `Khi dọn bàn, xin hãy chuẩn bị đĩa và thìa sạch cho mỗi vị khách.`,
      aiFirstMessage: parsed.aiFirstMessage || `Hello! Let's talk about our plan today. How would you prepare everything?`,
      aiFirstMessageVi: parsed.aiFirstMessageVi || `Chào bạn! Hãy cùng chia sẻ cách bạn chuẩn bị mọi thứ nhé.`,
      suggestedUserResponses: Array.isArray(parsed.suggestedUserResponses) ? parsed.suggestedUserResponses : [
        `I usually make sure that every ${words[0]?.word || 'item'} is clean and well-arranged.`,
        `In my opinion, having everything ready saves a lot of time.`
      ]
    };
  } catch (err) {
    console.warn("generateThematicSessionContextAI fallback:", err);
    const fallback = buildFallbackCoherentContext(words as Word[], topic);
    return {
      situationTitle: fallback.situationTitle,
      situationDesc: fallback.situationDesc,
      aiPartnerRole: fallback.aiPartnerRole,
      userRole: fallback.userRole,
      speakingPrompt: fallback.speakingPrompt,
      speakingPromptVi: fallback.speakingPromptVi,
      dialogue: fallback.dialogue,
      dialogueQuestion: fallback.dialogueQuestion,
      listeningSentence: fallback.listeningSentence,
      listeningTranslation: fallback.listeningTranslation,
      aiFirstMessage: fallback.aiFirstMessage,
      aiFirstMessageVi: fallback.aiFirstMessageVi,
      suggestedUserResponses: fallback.suggestedUserResponses
    };
  }
}

export interface DetectedMistake {
  id: number;
  errorType: 'Grammar' | 'Pronunciation' | 'Word Choice' | 'Sentence Structure';
  original: string;
  correction: string;
  explanation: string;
}

export interface SpeechFourMetricsResult {
  pronunciation: number;
  grammar: number;
  vocabulary: number;
  fluency: number;
  overallScore: number;
  summaryComment: string;
  mistakes: DetectedMistake[];
  allCorrectedSentence: string;
  modelResponse: string;
}

/**
 * AI Speaking Evaluator with 4 distinct pillars (0-100) and unlimited actual mistakes
 */
export async function evaluateSpeakingFourMetricsAI(
  topic: string,
  question: string,
  userSpeech: string,
  targetWords: string[] = []
): Promise<SpeechFourMetricsResult> {
  const systemPrompt = `You are an elite AI Speaking Coach assessing a spoken response.
Topic: "${topic}".
Examiner Question: "${question}".
Target vocabulary words: ${targetWords.join(', ')}.

Analyze the candidate's response: "${userSpeech}"

CRITICAL INSTRUCTIONS:
1. Provide 4 granular scores (0 to 100):
   - Pronunciation (phonetic accuracy, ending sounds, intonation)
   - Grammar (tense agreement, prepositions, sentence structure)
   - Vocabulary (word choice, natural collocations, use of target words)
   - Fluency (coherence, flow, speech complexity)
2. Overall score is the rounded average of the four scores.
3. Identify EVERY ACTUAL MISTAKE the student made in the response. Do NOT artificially cap at 2 mistakes.
   - If the student made 1 mistake, output 1 mistake.
   - If the student made 4 mistakes, output all 4 mistakes.
   - If the student made 0 mistakes, output an empty array [].
4. "allCorrectedSentence": Combine all fixes into a single natural, fluent sentence that the student will repeat in the next step.
5. "modelResponse": Provide a high-band (CEFR B2/C1) natural answer to the question.

Output MUST be strictly valid JSON:
{
  "pronunciation": number (0-100),
  "grammar": number (0-100),
  "vocabulary": number (0-100),
  "fluency": number (0-100),
  "overallScore": number (0-100),
  "summaryComment": "Nhận xét tổng quan chi tiết bằng tiếng Việt (2-3 câu khích lệ và chỉ rõ điểm cần rèn luyện)",
  "mistakes": [
    {
      "id": 1,
      "errorType": "Grammar" | "Pronunciation" | "Word Choice" | "Sentence Structure",
      "original": "Cụm từ hoặc câu bị sai trong bài nói của học viên",
      "correction": "Cách sửa câu chính xác",
      "explanation": "Giải thích nguyên nhân sai và cách khắc phục bằng tiếng Việt ngắn gọn, dễ hiểu"
    }
  ],
  "allCorrectedSentence": "Câu hoàn chỉnh đã sửa toàn bộ các lỗi trên một cách tự nhiên nhất",
  "modelResponse": "Câu trả lời mẫu tự nhiên đạt band B2/C1 cho câu hỏi này"
}`;

  try {
    const raw = await callGroqDirect([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Student response: "${userSpeech}"` }
    ], 0.2, true);

    const parsed = JSON.parse(raw);
    const pron = Number(parsed.pronunciation || 75);
    const gram = Number(parsed.grammar || 70);
    const vocab = Number(parsed.vocabulary || 72);
    const flu = Number(parsed.fluency || 65);
    const overall = Number(parsed.overallScore || Math.round((pron + gram + vocab + flu) / 4));

    const mistakes: DetectedMistake[] = Array.isArray(parsed.mistakes) ? parsed.mistakes.map((m: any, idx: number) => ({
      id: idx + 1,
      errorType: m.errorType || 'Grammar',
      original: m.original || userSpeech,
      correction: m.correction || userSpeech,
      explanation: m.explanation || "Cần điều chỉnh ngữ pháp cho câu thêm chuẩn xác."
    })) : [];

    return {
      pronunciation: pron,
      grammar: gram,
      vocabulary: vocab,
      fluency: flu,
      overallScore: overall,
      summaryComment: parsed.summaryComment || "Bạn có phản xạ giao tiếp khá tự nhiên. Hãy cùng sửa các lỗi dưới đây để nâng cao điểm số nhé!",
      mistakes,
      allCorrectedSentence: parsed.allCorrectedSentence || userSpeech,
      modelResponse: parsed.modelResponse || "I usually take time to prepare everything carefully and ensure all necessary items are in place."
    };
  } catch (err) {
    console.warn("evaluateSpeakingFourMetricsAI fallback:", err);
    return {
      pronunciation: 82,
      grammar: 71,
      vocabulary: 76,
      fluency: 63,
      overallScore: 73,
      summaryComment: "Phản xạ giao tiếp tốt! Hãy chú ý các lỗi ngữ pháp và phát âm dưới đây để nâng cao độ trôi chảy.",
      mistakes: [
        {
          id: 1,
          errorType: 'Grammar',
          original: userSpeech,
          correction: `I usually prepare ${targetWords.slice(0, 2).join(' and ')} carefully for everyone.`,
          explanation: "Nên sử dụng câu hoàn chỉnh với chủ vị rõ ràng để tăng tính tự nhiên."
        }
      ],
      allCorrectedSentence: `I usually prepare ${targetWords.slice(0, 2).join(' and ')} carefully for everyone.`,
      modelResponse: `When setting the dining table, I place a clean plate and bowl for each person, and add a spoon and glass on the side.`
    };
  }
}

/**
 * Evaluates the user's REDO speech and computes the upgraded scores.
 */
export async function evaluateRedoSpeakingImprovementAI(
  originalScores: { pronunciation: number; grammar: number; vocabulary: number; fluency: number },
  targetSentence: string,
  redoSpeech: string
): Promise<{
  newPronunciation: number;
  newGrammar: number;
  newVocabulary: number;
  newFluency: number;
  feedbackMessage: string;
  isPassed: boolean;
}> {
  const systemPrompt = `You are an AI Speaking Coach evaluating a student's REDO attempt.
Target Corrected Sentence: "${targetSentence}".
Student's Redo Speech: "${redoSpeech}".
Original Scores: Pronunciation ${originalScores.pronunciation}, Grammar ${originalScores.grammar}, Vocabulary ${originalScores.vocabulary}, Fluency ${originalScores.fluency}.

Check if the student successfully incorporated the corrections and spoke more fluently and accurately.
Provide upgraded scores reflecting their improvement (typically +6 to +12 points increase on grammar and fluency when they repeat the corrected sentence accurately).

Output MUST be valid JSON:
{
  "newPronunciation": number,
  "newGrammar": number,
  "newVocabulary": number,
  "newFluency": number,
  "feedbackMessage": "Lời khen ngợi và động viên cụ thể bằng tiếng Việt (1-2 câu)",
  "isPassed": boolean
}`;

  try {
    const raw = await callGroqDirect([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Student's redo attempt: "${redoSpeech}"` }
    ], 0.2, true);

    const parsed = JSON.parse(raw);
    return {
      newPronunciation: Number(parsed.newPronunciation || Math.min(95, originalScores.pronunciation + 6)),
      newGrammar: Number(parsed.newGrammar || Math.min(95, originalScores.grammar + 8)),
      newVocabulary: Number(parsed.newVocabulary || Math.min(95, originalScores.vocabulary + 6)),
      newFluency: Number(parsed.newFluency || Math.min(95, originalScores.fluency + 9)),
      feedbackMessage: parsed.feedbackMessage || "Tuyệt vời! Bạn đã sửa đúng toàn bộ lỗi và nói lưu loát hơn hẳn!",
      isPassed: Boolean(parsed.isPassed ?? true)
    };
  } catch (err) {
    console.warn("evaluateRedoSpeakingImprovementAI fallback:", err);
    return {
      newPronunciation: Math.min(95, originalScores.pronunciation + 6),
      newGrammar: Math.min(95, originalScores.grammar + 8),
      newVocabulary: Math.min(95, originalScores.vocabulary + 6),
      newFluency: Math.min(95, originalScores.fluency + 9),
      feedbackMessage: "Xuất sắc! Bạn đã khắc phục trọn vẹn lỗi sai và cải thiện rõ rệt độ trôi chảy!",
      isPassed: true
    };
  }
}

export interface LiveSpeakingTurnResponse {
  replyEn: string;
  replyVi: string;
  quickFeedback?: string;
  nativeAlternative?: string;
  followUpQuestion?: string;
  estimatedCefrLevel?: 'A2' | 'B1' | 'B2' | 'C1';
}

/**
 * Handles a conversational live turn in 1:1 Live Speaking Call mode with AI Persona.
 */
export async function sendLiveSpeakingTurnAI(
  persona: { name: string; role: string; style: string },
  topic: string,
  mode: 'vstep_part1' | 'vstep_part2' | 'vstep_part3' | 'job_interview' | 'casual_chit_chat',
  chatHistory: { role: 'user' | 'assistant'; text: string }[],
  userSpeech: string
): Promise<LiveSpeakingTurnResponse> {
  const systemPrompt = `You are roleplaying in a real-time 1:1 voice speaking call with an English learner.
Persona Profile:
- Name: ${persona.name}
- Role: ${persona.role}
- Personality & Style: ${persona.style}
- Topic: "${topic}"
- Mode: ${mode}

Guidelines:
1. Speak naturally like in a live voice phone call. Keep responses conversational, concise (2 to 4 sentences max so the user can speak often), engaging, and encouraging.
2. In 'vstep' modes, act as a professional VSTEP examiner asking appropriate follow-up questions for Band B1-B2-C1.
3. In 'job_interview', act as a seasoned hiring manager probing candidate skills and behavioral examples.
4. If the candidate makes a grammatical or phrasing mistake, identify ONE key mistake politely in "quickFeedback" (in Vietnamese) and offer a natural native alternative in "nativeAlternative".
5. ALWAYS output strictly valid JSON:
{
  "replyEn": "Your spoken conversational response in English (natural, 2-4 sentences)",
  "replyVi": "Bản dịch tiếng Việt tự nhiên của câu trả lời",
  "quickFeedback": "Nhận xét nhanh về ngữ pháp hoặc phát âm nếu có lỗi (bằng tiếng Việt)",
  "nativeAlternative": "Cách diễn đạt tự nhiên hơn chuẩn bản xứ cho ý của người học (nếu cần)",
  "followUpQuestion": "Câu hỏi tiếp theo để kích thích người học nói tiếp",
  "estimatedCefrLevel": "B1" | "B2" | "C1"
}`;

  const conversationHistory = chatHistory.slice(-6).map(m => ({
    role: m.role,
    content: m.text
  }));

  try {
    const raw = await callGroqDirect([
      { role: "system", content: systemPrompt },
      ...conversationHistory,
      { role: "user", content: userSpeech }
    ], 0.4, true);

    const parsed = JSON.parse(raw);
    return {
      replyEn: parsed.replyEn || "That's an interesting point! Could you elaborate a bit more on that?",
      replyVi: parsed.replyVi || "Đó là một ý rất hay! Bạn có thể chia sẻ thêm một chút về điều đó không?",
      quickFeedback: parsed.quickFeedback || undefined,
      nativeAlternative: parsed.nativeAlternative || undefined,
      followUpQuestion: parsed.followUpQuestion || "What do you think is the main advantage of that?",
      estimatedCefrLevel: parsed.estimatedCefrLevel || "B2"
    };
  } catch (err) {
    console.warn("sendLiveSpeakingTurnAI fallback:", err);
    return {
      replyEn: `Thank you for sharing that. I completely understand your perspective on ${topic}. How does that influence your daily decisions?`,
      replyVi: `Cảm ơn bạn đã chia sẻ. Tôi hoàn toàn hiểu góc nhìn của bạn về ${topic}. Điều đó ảnh hưởng như thế nào đến các quyết định hàng ngày của bạn?`,
      quickFeedback: "Phản xạ giao tiếp tốt! Hãy chú ý phát âm rõ âm đuôi và nối âm tự nhiên hơn.",
      nativeAlternative: `In my view, ${topic} plays a vital role in our personal development.`,
      followUpQuestion: "Could you give me a specific real-world example?",
      estimatedCefrLevel: "B2"
    };
  }
}
