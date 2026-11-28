import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import http from "http";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3002;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
  const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
  let serverCachedModels: string[] | null = null;

  async function getServerGroqModels(): Promise<string[]> {
    if (serverCachedModels && serverCachedModels.length > 0) {
      return serverCachedModels;
    }
    try {
      const res = await fetch("https://api.groq.com/openai/v1/models", {
        headers: { "Authorization": `Bearer ${GROQ_API_KEY}` }
      });
      if (res.ok) {
        const data: any = await res.json();
        const list: string[] = data.data?.map((m: any) => m.id) || [];
        const textModels = list.filter((id: string) => 
          !id.includes("whisper") && 
          !id.includes("guard") &&
          !id.includes("orpheus-arabic")
        );
        const preferredPriority = [
          "qwen/qwen3.8-27b",
          "openai/gpt-oss-120b",
          "openai/gpt-oss-20b",
          "allam-2-7b",
          "llama-3.3-70b-versatile",
          "llama-3.1-8b-instant"
        ];
        if (textModels.length > 0) {
          textModels.sort((a, b) => {
            const idxA = preferredPriority.indexOf(a);
            const idxB = preferredPriority.indexOf(b);
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            if (idxA !== -1) return -1;
            if (idxB !== -1) return 1;
            return 0;
          });
          serverCachedModels = textModels;
          return textModels;
        }
      }
    } catch (e) {
      console.warn("Server model discovery error:", e);
    }
    return [
      "qwen/qwen3.8-27b",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "allam-2-7b",
      "llama-3.3-70b-versatile",
      "llama-3.1-8b-instant"
    ];
  }

  async function callGroq(messages: any[], temperature = 0.7, jsonMode = false) {
    const models = await getServerGroqModels();
    let lastError: any = null;
    for (const model of models) {
      try {
        const res = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${GROQ_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model,
            messages,
            temperature,
            ...(jsonMode ? { response_format: { type: "json_object" } } : {})
          })
        });

        if (res.ok) {
          const data: any = await res.json();
          return data.choices[0]?.message?.content || "";
        }

        const errText = await res.text();
        if (
          res.status === 404 || 
          res.status === 400 || 
          errText.includes("model_not_found") || 
          errText.includes("model_decommissioned") ||
          errText.includes("decommissioned")
        ) {
          console.warn(`Groq server model ${model} skipped (${res.status}): ${errText}. Trying next...`);
          lastError = new Error(`Groq model ${model} not available: ${errText}`);
          continue;
        }

        throw new Error(`Groq API error (${res.status}): ${errText}`);
      } catch (err: any) {
        if (
          err.message && 
          (err.message.includes("model_not_found") || err.message.includes("model_decommissioned") || err.message.includes("decommissioned"))
        ) {
          lastError = err;
          continue;
        }
        throw err;
      }
    }
    throw lastError || new Error("All Groq models failed.");
  }

  // 1. AI Interactive Chat / Roleplay Endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { messages, scenario = "free_talk", targetLevel = "B2" } = req.body;
      
      const scenarioPrompts: Record<string, string> = {
        job_interview: "You are a friendly yet professional HR Director at an international company. Interview the candidate in English. Keep your questions and responses realistic, engaging, and suitable for a job interview.",
        travel: "You are a local tour guide / hotel concierge helping an international traveler. Be warm, helpful, and conversational in English.",
        restaurant: "You are a polite waiter/waitress at a modern bistro in London. Take the customer's order, make recommendations, and chat courteously.",
        vstep_speaking: "You are an official VSTEP Speaking Examiner. Conduct the speaking test politely and professionally. Ask follow-up questions suitable for VSTEP B1-B2-C1 levels.",
        free_talk: "You are an encouraging and fluent native English speaking friend. Have natural, engaging conversations on everyday topics."
      };

      const systemPrompt = `You are an AI English Tutor & Conversation Partner (${scenarioPrompts[scenario] || scenarioPrompts.free_talk}).
Target learner CEFR level: ${targetLevel}.
CRITICAL INSTRUCTIONS:
1. Always respond in natural, engaging English suitable for the scenario (2-4 sentences max per turn).
2. End with an open-ended question to keep the conversation flowing.
3. In addition to your conversational reply, analyze the user's latest English message for any grammar, phrasing, or vocabulary errors.
4. Output MUST be valid JSON with this exact structure:
{
  "reply": "Your conversational reply in English",
  "replyVi": "Bản dịch tiếng Việt của câu trả lời trên",
  "feedback": "Nhận xét ngắn về câu tiếng Anh của người dùng: sửa lỗi ngữ pháp/từ vựng nếu có, hoặc khen ngợi nếu câu tự nhiên. (Bằng tiếng Việt)",
  "betterAlternative": "Cách diễn đạt tự nhiên hơn hoặc nâng cấp từ vựng nếu có (tiếng Anh kèm giải thích ngắn tiếng Việt)",
  "suggestedReplies": ["Gợi ý câu trả lời 1", "Gợi ý câu trả lời 2"]
}`;

      const conversation = [
        { role: "system", content: systemPrompt },
        ...(messages || [])
      ];

      const raw = await callGroq(conversation, 0.7, true);
      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = { reply: raw, replyVi: "", feedback: "", betterAlternative: "", suggestedReplies: [] };
      }
      res.json(parsed);
    } catch (error: any) {
      console.error("AI Chat error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with AI" });
    }
  });

  // 2. AI VSTEP Writing Grader Endpoint
  app.post("/api/ai/grade-writing", async (req, res) => {
    try {
      const { taskType = "task2", prompt = "", essay = "" } = req.body;
      
      const systemPrompt = `You are a certified senior VSTEP Writing Examiner (Vietnamese Standardized Test of English Proficiency - B1, B2, C1).
Grade the candidate's essay rigorously based on the official 4 VSTEP criteria:
1. Task Achievement / Fulfillment (0-10)
2. Organization & Cohesion (0-10)
3. Lexical Resource (0-10)
4. Grammatical Range & Accuracy (0-10)

Overall score is the average of 4 criteria, rounded to 0.5.
CEFR Equivalence:
- < 4.0: Below B1
- 4.0 - 5.5: B1
- 6.0 - 8.0: B2
- 8.5 - 10.0: C1

Output MUST be valid JSON matching this schema:
{
  "overallScore": number,
  "cefrLevel": "Below B1" | "B1" | "B2" | "C1",
  "wordCount": number,
  "criteria": {
    "taskAchievement": { "score": number, "comment": "Nhận xét chi tiết bằng tiếng Việt" },
    "organization": { "score": number, "comment": "Nhận xét chi tiết bằng tiếng Việt" },
    "vocabulary": { "score": number, "comment": "Nhận xét chi tiết bằng tiếng Việt" },
    "grammar": { "score": number, "comment": "Nhận xét chi tiết bằng tiếng Việt" }
  },
  "strengths": ["Điểm mạnh 1", "Điểm mạnh 2"],
  "weaknesses": ["Điểm cần khắc phục 1", "Điểm cần khắc phục 2"],
  "sentenceCorrections": [
    {
      "original": "Original sentence with errors",
      "corrected": "Corrected and polished sentence",
      "explanation": "Giải thích lỗi ngữ pháp/dùng từ bằng tiếng Việt"
    }
  ],
  "improvedSample": "A high-scoring B2/C1 model rewrite of this essay",
  "advice": "Lời khuyên tổng kết để nâng band điểm trong kỳ thi VSTEP tiếp theo"
}`;

      const userContent = `Task: ${taskType === "task1" ? "VSTEP Task 1 (Letter/Email - 120 words)" : "VSTEP Task 2 (Essay - 250 words)"}\nPrompt: ${prompt}\n\nCandidate's Essay:\n${essay}`;

      const raw = await callGroq([
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent }
      ], 0.3, true);

      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = { error: "Failed to parse evaluation", raw };
      }
      res.json(parsed);
    } catch (error: any) {
      console.error("AI Writing Grader error:", error);
      res.status(500).json({ error: error.message || "Failed to grade writing" });
    }
  });

  // 3. AI Question Explanation Endpoint
  app.post("/api/ai/explain", async (req, res) => {
    try {
      const { question, options, correctAnswer, userAnswer, context = "" } = req.body;
      
      const systemPrompt = `You are a master VSTEP test preparation tutor.
Explain a VSTEP test question thoroughly in Vietnamese.
Help the learner understand:
1. Why the correct answer is right, citing specific sentences/clues in the context.
2. Why the other options (including the user's answer if wrong) are incorrect / distractor traps.
3. Key grammar rule or vocabulary in this question that frequently appears in VSTEP.
4. Practical test-taking tip for this question type.

Output JSON structure:
{
  "whyCorrect": "Giải thích chi tiết tại sao đáp án đúng là đúng, kèm trích dẫn chứng cứ trong bài",
  "distractorAnalysis": "Phân tích các đáp án gây nhiễu và bẫy thường gặp",
  "keyVocabulary": [
    { "word": "word/phrase", "meaning": "nghĩa tiếng Việt", "usage": "cách dùng trong đề thi" }
  ],
  "grammarNote": "Điểm ngữ pháp trọng tâm cần nhớ",
  "testTip": "Mẹo làm nhanh dạng câu này khi đi thi thật"
}`;

      const userContent = `Context:\n${context}\n\nQuestion: ${question}\nOptions: ${JSON.stringify(options)}\nCorrect Answer: ${correctAnswer}\nUser's Selected Answer: ${userAnswer || "None"}`;

      const raw = await callGroq([
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent }
      ], 0.4, true);

      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = { whyCorrect: raw, distractorAnalysis: "", keyVocabulary: [], grammarNote: "", testTip: "" };
      }
      res.json(parsed);
    } catch (error: any) {
      console.error("AI Explanation error:", error);
      res.status(500).json({ error: error.message || "Failed to explain question" });
    }
  });

  // 4. AI Speaking Evaluator Endpoint
  app.post("/api/ai/analyze-speaking", async (req, res) => {
    try {
      const { part = 1, topic = "", transcript = "" } = req.body;
      
      const systemPrompt = `You are an official VSTEP Speaking Examiner.
Evaluate the candidate's spoken response transcript for VSTEP Speaking Part ${part} (Topic: "${topic}").
Criteria:
- Fluency & Coherence
- Lexical Resource
- Grammatical Range & Accuracy
- Pronunciation and intonation suggestions

Output JSON:
{
  "score": number (0-10, rounded to 0.5),
  "cefrLevel": "Below B1" | "B1" | "B2" | "C1",
  "feedback": "Nhận xét chi tiết bằng tiếng Việt về phát âm, độ lưu loát và từ vựng",
  "correctedTranscript": "Bản chỉnh sửa lỗi ngữ pháp & phát âm từ ngữ",
  "highBandSample": "Câu trả lời mẫu đạt band B2/C1 cho chủ đề này",
  "usefulPhrases": ["Cụm từ hữu ích 1 kèm nghĩa", "Cụm từ hữu ích 2 kèm nghĩa"]
}`;

      const raw = await callGroq([
        { role: "system", content: systemPrompt },
        { role: "user", content: `Topic: ${topic}\nPart: ${part}\nCandidate Speech Transcript:\n"${transcript}"` }
      ], 0.3, true);

      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = { score: 6.0, cefrLevel: "B1", feedback: raw, highBandSample: "", usefulPhrases: [] };
      }
      res.json(parsed);
    } catch (error: any) {
      console.error("AI Speaking Evaluator error:", error);
      res.status(500).json({ error: error.message || "Failed to evaluate speaking" });
    }
  });

  // 5. AI TOEIC L&R Trap & Paraphrase Explainer Endpoint
  app.post("/api/ai/toeic-explain", async (req, res) => {
    try {
      const { part = 5, question, options, correctAnswer, userAnswer, context = "" } = req.body;

      const systemPrompt = `You are a master TOEIC Listening & Reading tutor (ETS 990 specialist).
Explain a TOEIC Part ${part} question thoroughly in Vietnamese, translating the question/context and breaking down EVERY SINGLE option (A, B, C, D) case-by-case so the student clearly sees why the right choice is right and why each distractor fails.
Output valid JSON matching this schema:
{
  "whyCorrect": "Dịch nghĩa tiếng Việt đầy đủ câu hỏi/ngữ cảnh + Giải thích chi tiết tại sao đáp án đúng chính xác về ngữ pháp/ngữ nghĩa/dẫn chứng",
  "distractorAnalysis": "Phân tích rõ TỪNG lựa chọn còn lại (ví dụ: '• (A) Dịch nghĩa: ... -> Sai vì ...\\n• (B) Dịch nghĩa: ... -> Bẫy đồng âm/sai từ loại vì ...')",
  "rule3Seconds": "Quy tắc nhận diện đáp án trong 3 giây khi đi thi thật",
  "paraphraseMap": "Cặp từ đồng nghĩa bị biến hình (nếu có)",
  "testTip": "Mẹo phân bổ thời gian & tránh bẫy cho Part ${part}"
}`;

      const userContent = `Context/Audio Script:\n${context}\n\nQuestion: ${question}\nOptions: ${JSON.stringify(options)}\nCorrect Answer: ${correctAnswer}\nUser's Answer: ${userAnswer || "None"}`;

      const raw = await callGroq([
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent }
      ], 0.3, true);

      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = { whyCorrect: raw, distractorAnalysis: "", rule3Seconds: "", paraphraseMap: "", testTip: "" };
      }
      res.json(parsed);
    } catch (error: any) {
      console.error("AI TOEIC Explainer error:", error);
      res.status(500).json({ error: error.message || "Failed to explain TOEIC question" });
    }
  });

  const server = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: { server },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
