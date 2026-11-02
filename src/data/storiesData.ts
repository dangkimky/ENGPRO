export interface StorySentence {
  id: number;
  en: string;
  vi: string;
}

export interface StoryVocabulary {
  word: string;
  ipa: string;
  type: string;
  meaning: string;
  contextSentence: string;
}

export interface StoryQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface StoryItem {
  id: string;
  title: string;
  titleVi: string;
  author: string;
  genre: 'Classic' | 'Mystery' | 'Fantasy' | 'Sci-Fi' | 'Personal Growth';
  level: 'A2' | 'B1' | 'B2' | 'C1';
  readTimeMins: number;
  coverImage: string;
  tagline: string;
  summaryVi: string;
  sentences: StorySentence[];
  keyVocabulary: StoryVocabulary[];
  quiz: StoryQuizQuestion[];
}

export const STORIES_DATA: StoryItem[] = [
  {
    id: 'little-prince',
    title: 'The Little Prince: The Secret of the Fox',
    titleVi: 'Hoàng Tử Bé: Bí mật của chú Cáo',
    author: 'Antoine de Saint-Exupéry',
    genre: 'Classic',
    level: 'A2',
    readTimeMins: 5,
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
    tagline: 'Điều cốt lõi chỉ có thể nhìn thấy bằng trái tim, mắt trần không thể thấy được.',
    summaryVi: 'Cuộc gặp gỡ huyền thoại giữa Hoàng Tử Bé và chú Cáo cô đơn giữa sa mạc, dạy chúng ta về ý nghĩa của việc thuần hóa và tình bạn chân thành.',
    sentences: [
      {
        id: 1,
        en: "It was then that the fox appeared under the golden afternoon sun.",
        vi: "Chính lúc ấy, một chú cáo xuất hiện dưới ánh nắng vàng của buổi chiều."
      },
      {
        id: 2,
        en: "'Good morning,' said the fox politely, sitting quietly in the grass.",
        vi: "'Chào buổi sáng,' chú cáo lịch sự nói, ngồi lặng yên trong đám cỏ."
      },
      {
        id: 3,
        en: "'Good morning,' the little prince responded courteously, although when he turned around he saw nothing.",
        vi: "'Chào buổi sáng,' hoàng tử bé đáp lại nhã nhặn, dẫu khi cậu quay lại nhìn thì chẳng thấy ai."
      },
      {
        id: 4,
        en: "'I am right here,' said the gentle voice, 'under the apple tree.'",
        vi: "'Tôi ở ngay đây này,' giọng nói dịu dàng cất lên, 'dưới gốc cây táo.'"
      },
      {
        id: 5,
        en: "'Who are you?' asked the little prince. 'You are very pretty to look at.'",
        vi: "'Bạn là ai thế?' hoàng tử bé hỏi. 'Trông bạn thật xinh đẹp.'"
      },
      {
        id: 6,
        en: "'I am a fox,' the creature said with a slight twitch of his ears.",
        vi: "'Tôi là một con cáo,' con vật nói với cái khẽ vẫy tai."
      },
      {
        id: 7,
        en: "'Come and play with me,' proposed the little prince. 'I am feeling terribly sad today.'",
        vi: "'Hãy đến chơi với tôi đi,' hoàng tử bé đề nghị. 'Hôm nay tôi cảm thấy buồn vô hạn.'"
      },
      {
        id: 8,
        en: "'I cannot play with you,' the fox whispered softly. 'I am not tamed.'",
        vi: "'Tôi không thể chơi với bạn được,' chú cáo khẽ thì thầm. 'Tôi chưa được thuần hóa.'"
      },
      {
        id: 9,
        en: "'Ah! Please excuse me,' said the little prince, but after some thought he added: 'What does tame mean?'",
        vi: "'Ôi! Xin thứ lỗi cho tôi,' hoàng tử bé nói, nhưng sau một thoáng suy nghĩ cậu hỏi thêm: 'Thuần hóa có nghĩa là gì?'"
      },
      {
        id: 10,
        en: "'It is an act too often neglected,' explained the fox. 'It means to establish ties.'",
        vi: "'Đó là một hành động quá thường bị lãng quên,' chú cáo giải thích. 'Nó có nghĩa là tạo dựng sự gắn kết.'"
      },
      {
        id: 11,
        en: "'To me, you are still nothing more than a little boy who is like a hundred thousand other little boys.'",
        vi: "'Đối với tôi, bạn vẫn chỉ là một cậu bé như trăm ngàn cậu bé khác.'"
      },
      {
        id: 12,
        en: "'And I have no need of you. And you, on your part, have no need of me.'",
        vi: "'Và tôi không có nhu cầu cần bạn. Còn bạn, về phần mình, cũng chẳng cần đến tôi.'"
      },
      {
        id: 13,
        en: "'But if you tame me, then we shall need each other. To me, you will be unique in all the world.'",
        vi: "'Nhưng nếu bạn thuần hóa tôi, đôi ta sẽ cần đến nhau. Đối với tôi, bạn sẽ là duy nhất trên khắp thế gian này.'"
      },
      {
        id: 14,
        en: "'And here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye.'",
        vi: "'Và đây là bí mật của tôi, một bí mật vô cùng giản đơn: Chỉ bằng trái tim người ta mới có thể nhìn thấu tỏ; những điều cốt lõi mắt trần không thể nào thấy được.'"
      }
    ],
    keyVocabulary: [
      {
        word: 'Tamed',
        ipa: '/teɪmd/',
        type: 'adj',
        meaning: 'Được thuần hóa, đã trở nên thân thiết',
        contextSentence: 'I cannot play with you. I am not tamed.'
      },
      {
        word: 'Neglected',
        ipa: '/nɪˈɡlek.tɪd/',
        type: 'adj',
        meaning: 'Bị bỏ quên, không được đoái hoài',
        contextSentence: 'It is an act too often neglected.'
      },
      {
        word: 'Establish ties',
        ipa: '/ɪˈstæb.lɪʃ taɪz/',
        type: 'idiom',
        meaning: 'Tạo dựng mối dây gắn kết, gắn bó tình cảm',
        contextSentence: 'It means to establish ties.'
      },
      {
        word: 'Unique',
        ipa: '/juːˈniːk/',
        type: 'adj',
        meaning: 'Độc nhất vô nhị, đặc biệt nhất',
        contextSentence: 'To me, you will be unique in all the world.'
      },
      {
        word: 'Essential',
        ipa: '/ɪˈsen.ʃəl/',
        type: 'adj',
        meaning: 'Cốt lõi, thiết yếu, quan trọng nhất',
        contextSentence: 'What is essential is invisible to the eye.'
      }
    ],
    quiz: [
      {
        question: "Why did the fox refuse to play with the little prince at first?",
        options: [
          "Because he was afraid of humans",
          "Because he had not been tamed yet",
          "Because he was too busy hunting chickens",
          "Because the weather was too hot"
        ],
        correctAnswer: 1,
        explanation: "Chú cáo giải thích rằng chú chưa thể chơi cùng hoàng tử bé vì chú chưa được thuần hóa ('I am not tamed')."
      },
      {
        question: "According to the fox, what does 'to tame' mean?",
        options: [
          "To lock someone in a cage",
          "To teach someone tricks",
          "To establish ties and become meaningful to each other",
          "To conquer nature"
        ],
        correctAnswer: 2,
        explanation: "Chú cáo định nghĩa thuần hóa chính là 'to establish ties' (tạo dựng mối dây liên kết, gắn bó yêu thương)."
      },
      {
        question: "What was the fox's core secret shared with the little prince?",
        options: [
          "Gold is the most valuable thing on Earth",
          "Only with the heart can one see rightly; what is essential is invisible to the eye",
          "Foxes are smarter than all other desert animals",
          "Sadness will always disappear after sunset"
        ],
        correctAnswer: 1,
        explanation: "Bí mật bất hủ của chú cáo: 'It is only with the heart that one can see rightly; what is essential is invisible to the eye'."
      }
    ]
  },
  {
    id: 'sherlock-speckled-band',
    title: 'The Adventure of the Speckled Band',
    titleVi: 'Vụ án dải băng lốm đốm',
    author: 'Arthur Conan Doyle',
    genre: 'Mystery',
    level: 'B2',
    readTimeMins: 7,
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800',
    tagline: 'Khi bạn loại bỏ tất cả những điều bất khả, điều còn lại dù khó tin đến đâu cũng chính là sự thật.',
    summaryVi: 'Sherlock Holmes và bác sĩ Watson tiếp đón cô Helen Stoner trong một buổi sáng giá lạnh tháng Tư, mở đầu cuộc điều tra về cái chết đầy uẩn khúc của người chị gái tại thái ấp Stoke Moran.',
    sentences: [
      {
        id: 1,
        en: "It was early in April in the year 1883 that I woke one morning to find Sherlock Holmes standing by my bedside.",
        vi: "Đó là vào một buổi sớm tháng Tư năm 1883, tôi tỉnh giấc và thấy Sherlock Holmes đã đứng sẵn bên cạnh giường ngủ."
      },
      {
        id: 2,
        en: "'Very sorry to knock you up, Watson,' said he, 'but a young lady has arrived in a considerable state of agitation.'",
        vi: "'Rất tiếc vì đã đánh thức cậu dậy, Watson,' anh nói, 'nhưng có một quý cô vừa tới trong tâm trạng vô cùng hoảng sợ và bấn loạn.'"
      },
      {
        id: 3,
        en: "'She is waiting downstairs in the sitting room, shivering from terror despite the roaring fireplace.'",
        vi: "'Cô ấy đang chờ dưới phòng khách, run rẩy vì kinh hãi dù lò sưởi đang cháy rực.'"
      },
      {
        id: 4,
        en: "I rapidly dressed and accompanied my companion down the wooden stairs to meet our unexpected visitor.",
        vi: "Tôi nhanh chóng mặc quần áo và cùng người bạn đồng hành bước xuống cầu thang gỗ để gặp vị khách bất ngờ."
      },
      {
        id: 5,
        en: "A lady dressed in black and heavily veiled was seated by the window, her hands trembling uncontrollably.",
        vi: "Một quý cô vận đồ tang đen với chiếc mạng che mặt dày đang ngồi bên cửa sổ, đôi bàn tay cô run lên không kiểm soát."
      },
      {
        id: 6,
        en: "'Do not fear, madam,' said Holmes soothingly, patting her wrist gently. 'We shall soon set matters right.'",
        vi: "'Xin đừng sợ, thưa cô,' Holmes dịu giọng trấn an, khẽ vỗ nhẹ lên cổ tay cô. 'Chúng tôi sẽ sớm làm sáng tỏ mọi chuyện thôi.'"
      },
      {
        id: 7,
        en: "'It is not cold which makes me shiver,' said the woman in a low voice, shifting her seat as requested.",
        vi: "'Không phải vì cái lạnh mà tôi run rẩy đâu,' người phụ nữ khẽ nói, dịch chuyển ghế theo lời mời."
      },
      {
        id: 8,
        en: "'It is fear, Mr. Holmes. It is pure, absolute terror of the unknown.'",
        vi: "'Đó là sự sợ hãi, thưa ngài Holmes. Một nỗi kinh hoàng tột độ trước những điều bí ẩn khôn lường.'"
      },
      {
        id: 9,
        en: "She raised her veil as she spoke, and we could perceive that she was indeed in a pitiable state of agitation.",
        vi: "Cô vén mạng che mặt lên khi nói, và chúng tôi có thể nhận ra cô quả thực đang rơi vào trạng thái bấn loạn đáng thương."
      },
      {
        id: 10,
        en: "'My name is Helen Stoner,' she explained, 'and I reside with my stepfather, the last survivor of an ancient Saxon family.'",
        vi: "'Tên tôi là Helen Stoner,' cô giải thích, 'và tôi sống cùng cha dượng, hậu duệ cuối cùng của một dòng họ Saxon cổ xưa.'"
      },
      {
        id: 11,
        en: "'Two years ago, my twin sister Julia died under mysterious circumstances, just two weeks before her wedding day.'",
        vi: "'Hai năm trước, người chị gái sinh đôi Julia của tôi đã qua đời trong những tình cảnh đầy bí ẩn, chỉ đúng hai tuần trước ngày cưới.'"
      },
      {
        id: 12,
        en: "'Her dying words still echo in my mind: It was the speckled band! Oh, Helen, it was the band!'",
        vi: "'Những lời trăng trối của chị ấy vẫn văng vẳng trong tâm trí tôi: Đó là dải băng lốm đốm! Ôi Helen, chính là dải băng ấy!'"
      },
      {
        id: 13,
        en: "Holmes leaned forward, his keen grey eyes flashing with intellectual excitement and unwavering determination.",
        vi: "Holmes nghiêng người về phía trước, đôi mắt xám sắc sảo lóe lên niềm hào hứng trí tuệ và sự quyết tâm kiên định."
      }
    ],
    keyVocabulary: [
      {
        word: 'Agitation',
        ipa: '/ˌædʒ.ɪˈteɪ.ʃən/',
        type: 'n',
        meaning: 'Sự bồn chồn, bấn loạn, kích động tinh thần',
        contextSentence: 'A young lady has arrived in a considerable state of agitation.'
      },
      {
        word: 'Shivering',
        ipa: '/ˈʃɪv.ər.ɪŋ/',
        type: 'v-ing / adj',
        meaning: 'Run rẩy vì lạnh hoặc vì sợ hãi',
        contextSentence: 'Shivering from terror despite the roaring fireplace.'
      },
      {
        word: 'Soothingly',
        ipa: '/ˈsuː.ðɪŋ.li/',
        type: 'adv',
        meaning: 'Một cách êm ái, an ủi, xoa dịu',
        contextSentence: "'Do not fear,' said Holmes soothingly."
      },
      {
        word: 'Unwavering',
        ipa: '/ʌnˈweɪ.vər.ɪŋ/',
        type: 'adj',
        meaning: 'Kiên định, không dao động, vững chãi',
        contextSentence: 'His eyes flashed with unwavering determination.'
      },
      {
        word: 'Circumstances',
        ipa: '/ˈsɜː.kəm.stɑːnsɪz/',
        type: 'n',
        meaning: 'Hoàn cảnh, tình huống, điều kiện xảy ra',
        contextSentence: 'My twin sister Julia died under mysterious circumstances.'
      }
    ],
    quiz: [
      {
        question: "Why was Helen Stoner shivering when she arrived at 221B Baker Street?",
        options: [
          "Because the morning air was freezing cold",
          "Because she was soaked in heavy rain",
          "Because of absolute terror and fear",
          "Because she was suffering from an illness"
        ],
        correctAnswer: 2,
        explanation: "Cô khẳng định không phải vì lạnh mà run rẩy, mà là vì nỗi sợ hãi tột cùng ('It is fear... pure, absolute terror')."
      },
      {
        question: "When did Helen's twin sister Julia pass away?",
        options: [
          "Ten years ago during a storm",
          "Two weeks before her scheduled wedding day",
          "On Christmas Eve",
          "Just yesterday evening"
        ],
        correctAnswer: 1,
        explanation: "Chị gái Julia qua đời bí ẩn chỉ 2 tuần trước ngày cưới ('just two weeks before her wedding day')."
      },
      {
        question: "What were the dying words of Julia Stoner?",
        options: [
          "The fire is burning",
          "Beware of the stepfather",
          "It was the speckled band!",
          "Save the family inheritance"
        ],
        correctAnswer: 2,
        explanation: "Lời trăn trối của Julia: 'It was the speckled band! Oh, Helen, it was the band!'."
      }
    ]
  },
  {
    id: 'alice-wonderland',
    title: "Alice's Adventures in Wonderland: Down the Rabbit Hole",
    titleVi: 'Alice ở Xứ Sở Thần Tiên: Rơi vào hang thỏ',
    author: 'Lewis Carroll',
    genre: 'Fantasy',
    level: 'B1',
    readTimeMins: 5,
    coverImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    tagline: 'Càng lúc càng kỳ lạ và kỳ ảo!',
    summaryVi: 'Alice đang buồn ngủ ngồi bên bờ sông cùng chị gái thì bất ngờ nhìn thấy một chú Thỏ Trắng mặc áo gi-lê và đeo đồng hồ quả quýt chạy qua, dẫn cô vào một cuộc phiêu lưu bất tận.',
    sentences: [
      {
        id: 1,
        en: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do.",
        vi: "Alice bắt đầu cảm thấy mệt mỏi vì phải ngồi cạnh chị gái trên bờ sông mà chẳng có việc gì để làm."
      },
      {
        id: 2,
        en: "Once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it.",
        vi: "Một đôi lần cô bé liếc nhìn vào cuốn sách chị gái đang đọc, nhưng cuốn sách chẳng hề có tranh ảnh hay các đoạn hội thoại nào."
      },
      {
        id: 3,
        en: "'And what is the use of a book,' thought Alice, 'without pictures or conversation?'",
        vi: "'Và một cuốn sách thì có ích lợi gì chứ,' Alice nghĩ bụng, 'nếu không có lấy một bức tranh hay mẩu đối thoại nào?'"
      },
      {
        id: 4,
        en: "Suddenly, a White Rabbit with vibrant pink eyes ran close by her with extraordinary haste.",
        vi: "Bỗng nhiên, một chú Thỏ Trắng với đôi mắt hồng rực rỡ chạy vụt qua ngay sát bên cô với sự vội vã lạ kỳ."
      },
      {
        id: 5,
        en: "There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, 'Oh dear! I shall be late!'",
        vi: "Điều đó cũng chẳng có gì quá kỳ lạ; Alice cũng không hề nghĩ là điều bất thường khi nghe chú Thỏ tự lẩm bẩm: 'Ôi trời đất ơi! Mình sẽ muộn mất thôi!'"
      },
      {
        id: 6,
        en: "But when the Rabbit actually took a watch out of its waistcoat-pocket, and looked at it, Alice started to her feet.",
        vi: "Nhưng khi chú Thỏ thực sự rút một chiếc đồng hồ quả quýt ra khỏi túi áo gi-lê và nhìn vào đó, Alice liền bật dậy."
      },
      {
        id: 7,
        en: "Burning with curiosity, she ran across the green field after it, just in time to see it pop down a large rabbit-hole.",
        vi: "Bùng cháy sự tò mò, cô bé chạy băng qua cánh đồng cỏ xanh đuổi theo nó, vừa kịp lúc nhìn thấy chú thỏ chui tọt vào một cái hang thỏ lớn."
      },
      {
        id: 8,
        en: "In another moment down went Alice after it, never once considering how in the world she was to get out again.",
        vi: "Chỉ trong tích tắc tiếp theo, Alice liền nhảy bổ vào theo sau, không hề mảy may nghĩ xem làm thế quái nào mình có thể chui ra ngoài được."
      },
      {
        id: 9,
        en: "The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down.",
        vi: "Cái hang thỏ đi thẳng tắp như một đường hầm trong một quãng, rồi bất ngờ dốc thẳng đứng xuống dưới."
      },
      {
        id: 10,
        en: "So suddenly that Alice had not a moment to think about stopping herself before she found herself falling down a very deep well.",
        vi: "Đột ngột đến mức Alice chẳng kịp nghĩ đến chuyện hãm mình lại trước khi thấy mình đang rơi tự do xuống một cái giếng sâu thăm thẳm."
      },
      {
        id: 11,
        en: "Either the well was very deep, or she fell very slowly, for she had plenty of time as she went down to look about her.",
        vi: "Hoặc là cái giếng quá đỗi sâu, hoặc là cô bé rơi rất chậm, bởi cô có thừa thời gian để vừa rơi vừa ngó nghiêng xung quanh."
      },
      {
        id: 12,
        en: "'Curiouser and curiouser!' cried Alice. 'What a curious feeling! I must be falling right through the Earth!'",
        vi: "'Càng lúc càng kỳ lạ hơn nữa rồi!' Alice thốt lên. 'Một cảm giác kỳ quái làm sao! Chắc hẳn mình đang rơi xuyên qua tâm Trái Đất mất thôi!'"
      }
    ],
    keyVocabulary: [
      {
        word: 'Peeped',
        ipa: '/piːpt/',
        type: 'v-ed',
        meaning: 'Liếc nhìn lén, nhìn trộm nhanh',
        contextSentence: 'She had peeped into the book her sister was reading.'
      },
      {
        word: 'Haste',
        ipa: '/heɪst/',
        type: 'n',
        meaning: 'Sự vội vã, hối hả, hấp tấp',
        contextSentence: 'Ran close by her with extraordinary haste.'
      },
      {
        word: 'Waistcoat',
        ipa: '/ˈweɪst.kəʊt/',
        type: 'n',
        meaning: 'Áo gi-lê',
        contextSentence: 'Took a watch out of its waistcoat-pocket.'
      },
      {
        word: 'Curiosity',
        ipa: '/ˌkjʊə.riˈɒs.ə.ti/',
        type: 'n',
        meaning: 'Lòng hiếu kỳ, sự tò mò muốn khám phá',
        contextSentence: 'Burning with curiosity, she ran across the field.'
      },
      {
        word: 'Curiouser',
        ipa: '/ˈkjʊə.ri.ə.sər/',
        type: 'adj (informal)',
        meaning: 'Kỳ lạ hơn (cách dùng từ sáng tạo dí dỏm của Lewis Carroll)',
        contextSentence: "'Curiouser and curiouser!' cried Alice."
      }
    ],
    quiz: [
      {
        question: "What made Alice suddenly jump to her feet in astonishment?",
        options: [
          "A barking dog chased her",
          "Her sister called her name",
          "The Rabbit pulled a watch out of its waistcoat pocket",
          "A thunderstorm started"
        ],
        correctAnswer: 2,
        explanation: "Alice bật dậy ngạc nhiên khi thấy con thỏ rút chiếc đồng hồ ra khỏi túi áo gi-lê và xem giờ."
      },
      {
        question: "What did Alice fail to consider before leaping into the rabbit hole?",
        options: [
          "Whether she had brought enough food",
          "How she was going to get out again",
          "What time she needed to be home for dinner",
          "Whether the rabbit was dangerous"
        ],
        correctAnswer: 1,
        explanation: "Alice nhảy xuống mà không hề mảy may nghĩ xem làm sao mình có thể trèo ra ngoài được ('never once considering how... to get out again')."
      },
      {
        question: "Why was Alice able to look around during her fall?",
        options: [
          "She had a parachute",
          "The well was very deep or she fell very slowly",
          "The rabbit held her hand",
          "She was dreaming with her eyes open"
        ],
        correctAnswer: 1,
        explanation: "Cái giếng hoặc quá sâu, hoặc cô bé rơi rất chậm nên có đủ thời gian ngắm nhìn xung quanh."
      }
    ]
  },
  {
    id: 'great-gatsby',
    title: 'The Great Gatsby: The Green Light across the Bay',
    titleVi: 'Gatsby Vĩ Đại: Ánh đèn xanh bên kia vịnh',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    level: 'C1',
    readTimeMins: 6,
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=800',
    tagline: 'Và thế là chúng ta cứ tiến lên, những con thuyền ngược dòng nước, không ngừng bị đẩy lùi về quá khứ.',
    summaryVi: 'Nick Carraway quan sát người hàng xóm bí ẩn Jay Gatsby đứng một mình trong đêm đen tĩnh lặng trên bến tàu Long Island, vươn cánh tay đầy khao khát về phía ánh đèn xanh le lói từ ngôi nhà của Daisy.',
    sentences: [
      {
        id: 1,
        en: "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since.",
        vi: "Trong những năm tháng tuổi trẻ bồng bột và dễ tổn thương hơn, cha tôi đã cho tôi một lời khuyên mà tôi luôn nghiền ngẫm trong tâm trí suốt từ bấy đến nay."
      },
      {
        id: 2,
        en: "'Whenever you feel like criticizing anyone,' he told me, 'just remember that all the people in this world haven't had the advantages that you've had.'",
        vi: "'Bất cứ khi nào con cảm thấy muốn chỉ trích ai đó,' ông bảo tôi, 'hãy nhớ rằng không phải ai trên cõi đời này cũng có được những thuận lợi mà con đã có.'"
      },
      {
        id: 3,
        en: "It was a warm summer night when I first caught a glimpse of Mr. Gatsby himself.",
        vi: "Đó là một đêm hè oi ả khi lần đầu tiên tôi thoáng thấy hình bóng của chính ngài Gatsby."
      },
      {
        id: 4,
        en: "He had emerged from the shadow of my neighbor's mansion and was standing with his hands in his pockets regarding the silver pepper of the stars.",
        vi: "Anh bước ra từ bóng tối của tòa dinh thự bên cạnh và đứng với hai tay đút túi quần, lặng ngắm những vì sao lấp lánh như bụi bạc rải trên nền trời."
      },
      {
        id: 5,
        en: "Something in his leisurely movements and the secure position of his feet upon the lawn suggested that it was Mr. Gatsby himself, come out to determine what share was his of our local heavens.",
        vi: "Một điều gì đó trong dáng điệu khoan thai và thế đứng vững chãi trên bãi cỏ mách bảo tôi rằng đó chính là ngài Gatsby, bước ra để định đoạt phần bầu trời thuộc về mình."
      },
      {
        id: 6,
        en: "I decided not to call to him, for he gave a sudden intimation that he was content to be alone.",
        vi: "Tôi quyết định không cất tiếng gọi anh, bởi anh chợt toát ra một dấu hiệu cho thấy anh muốn được ở lại một mình."
      },
      {
        id: 7,
        en: "He stretched out his arms toward the dark water in a curious way, and, far as I was from him, I could have sworn he was trembling.",
        vi: "Anh vươn cả hai cánh tay về phía mặt nước đen thẫm theo một cách kỳ lạ, và dù tôi đứng khá xa, tôi dám thề rằng anh đang run rẩy."
      },
      {
        id: 8,
        en: "Involuntarily I glanced seaward—and distinguished nothing except a single green light, minute and far away, that might have been the end of a dock.",
        vi: "Một cách vô thức, tôi đưa mắt nhìn ra phía biển—và chẳng nhận ra gì ngoài một đốm sáng màu xanh lục lẻ loi, bé xíu và xa xăm, dường như nằm ở cuối một bến tàu."
      },
      {
        id: 9,
        en: "When I looked once more for Gatsby he had vanished, and I was left alone in the unquiet darkness.",
        vi: "Khi tôi nhìn lại tìm Gatsby thì anh đã biến mất, chỉ còn lại một mình tôi trong màn đêm thăm thẳm không hề yên ả."
      },
      {
        id: 10,
        en: "Gatsby believed in the green light, the orgastic future that year by year recedes before us.",
        vi: "Gatsby đã luôn tin vào ánh đèn màu xanh ấy, vào một tương lai rạng ngời ngây ngất mà năm này qua năm khác cứ lùi dần trước mắt chúng ta."
      },
      {
        id: 11,
        en: "It eluded us then, but that's no matter—tomorrow we will run faster, stretch out our arms farther... And one fine morning—",
        vi: "Nó đã tuột khỏi tầm tay ta khi ấy, nhưng chẳng sao cả—ngày mai ta sẽ chạy nhanh hơn, vươn cánh tay xa hơn nữa... Và vào một buổi sớm mai đẹp trời—"
      },
      {
        id: 12,
        en: "So we beat on, boats against the current, borne back ceaselessly into the past.",
        vi: "Và thế là chúng ta cứ kiên cường tiến lên, như những con thuyền bơi ngược dòng nước, không ngừng bị đẩy lùi về quá khứ."
      }
    ],
    keyVocabulary: [
      {
        word: 'Vulnerable',
        ipa: '/ˈvʌl.nər.ə.bəl/',
        type: 'adj',
        meaning: 'Dễ bị tổn thương, non nớt, nhạy cảm',
        contextSentence: 'In my younger and more vulnerable years.'
      },
      {
        word: 'Intimation',
        ipa: '/ˌɪn.tɪˈmeɪ.ʃən/',
        type: 'n',
        meaning: 'Dấu hiệu gián tiếp, sự ám chỉ tế nhị',
        contextSentence: 'He gave a sudden intimation that he was content to be alone.'
      },
      {
        word: 'Involuntarily',
        ipa: '/ɪnˈvɒl.ən.trəl.i/',
        type: 'adv',
        meaning: 'Một cách vô thức, không chủ ý',
        contextSentence: 'Involuntarily I glanced seaward.'
      },
      {
        word: 'Recedes',
        ipa: '/rɪˈsiːdz/',
        type: 'v',
        meaning: 'Lùi xa dần, rút lui về phía sau',
        contextSentence: 'The future that year by year recedes before us.'
      },
      {
        word: 'Ceaselessly',
        ipa: '/ˈsiːs.ləs.li/',
        type: 'adv',
        meaning: 'Không ngừng nghỉ, liên tục bất tận',
        contextSentence: 'Borne back ceaselessly into the past.'
      }
    ],
    quiz: [
      {
        question: "What advice did Nick Carraway's father give him about criticizing people?",
        options: [
          "Always speak the absolute truth without mercy",
          "Remember that not everyone has had the advantages you've had",
          "Never trust anyone from the wealthy class",
          "Keep your opinions strictly to yourself in business"
        ],
        correctAnswer: 1,
        explanation: "Lời cha dặn Nick: Hãy nhớ rằng không phải ai cũng có được những thuận lợi và may mắn như con."
      },
      {
        question: "What was Gatsby reaching his arms out toward in the dark?",
        options: [
          "A ship sailing to Europe",
          "The stars in the night sky",
          "A single green light at the end of a dock",
          "His expensive yellow car"
        ],
        correctAnswer: 2,
        explanation: "Gatsby vươn cánh tay khao khát về phía một đốm sáng xanh lục duy nhất ở cuối bến tàu ('a single green light')."
      },
      {
        question: "In the famous closing sentence, what metaphor is used for human struggle?",
        options: [
          "Birds flying through a fierce storm",
          "Boats beating against the current, borne back into the past",
          "Runners in a marathon that never finishes",
          "Climbers ascending a mountain of dreams"
        ],
        correctAnswer: 1,
        explanation: "Hình ảnh ẩn dụ kinh điển: 'So we beat on, boats against the current, borne back ceaselessly into the past'."
      }
    ]
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits: The Remarkable Power of the 1% Rule',
    titleVi: 'Thói Quen Nguyên Tử: Sức mạnh phi thường của quy tắc 1%',
    author: 'James Clear',
    genre: 'Personal Growth',
    level: 'B1',
    readTimeMins: 5,
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    tagline: 'Thay đổi nhỏ, kết quả phi thường: bạn không vươn lên tới tầm của mục tiêu, bạn rơi xuống ngang với trình độ của thói quen.',
    summaryVi: 'Khám phá bí mật toán học và tâm lý học đằng sau thói quen vi mô: Cải thiện chỉ 1% mỗi ngày sẽ giúp bạn tiến bộ gấp 37 lần sau một năm.',
    sentences: [
      {
        id: 1,
        en: "It is so easy to overestimate the importance of one defining moment and underestimate the value of making small improvements on a daily basis.",
        vi: "Thật quá dễ dàng để chúng ta thổi phồng tầm quan trọng của một khoảnh khắc định mệnh duy nhất và đánh giá thấp giá trị của những cải thiện nhỏ bé diễn ra hàng ngày."
      },
      {
        id: 2,
        en: "Too often, we convince ourselves that massive success requires massive, monumental action.",
        vi: "Chúng ta quá thường xuyên tự thuyết phục mình rằng thành công vĩ đại bắt buộc phải đi kèm với những hành động khổng lồ, mang tính tượng đài."
      },
      {
        id: 3,
        en: "Whether it is losing weight, building a business, or mastering a foreign language like English, we put immense pressure on ourselves to achieve an earth-shattering breakthrough.",
        vi: "Cho dù đó là giảm cân, khởi nghiệp hay chinh phục một ngoại ngữ như tiếng Anh, chúng ta luôn tự đặt lên vai mình áp lực ghê gớm để tạo ra một bước ngoặt long trời lở đất."
      },
      {
        id: 4,
        en: "Meanwhile, improving by just one percent isn't particularly notable—sometimes it isn't even noticeable at all.",
        vi: "Trong khi đó, việc tiến bộ chỉ vỏn vẹn một phần trăm lại chẳng có gì đáng để khoe khoang—đôi khi nó thậm chí còn chẳng thể nhận ra bằng mắt thường."
      },
      {
        id: 5,
        en: "Yet it can be far more meaningful in the long run. The difference a tiny improvement can make over time is astounding.",
        vi: "Thế nhưng nó lại có ý nghĩa to lớn hơn gấp bội về lâu dài. Sự khác biệt mà một cải thiện tí hon tạo ra theo thời gian là vô cùng kinh ngạc."
      },
      {
        id: 6,
        en: "Here is how the math works: If you can get 1 percent better each day for one year, you will end up thirty-seven times better by the time you're done.",
        vi: "Sau đây là cách mà phép toán vận hành: Nếu bạn có thể tốt hơn 1% mỗi ngày liên tục trong một năm, bạn sẽ trở nên giỏi hơn gấp 37 lần vào thời điểm một năm kết thúc."
      },
      {
        id: 7,
        en: "Conversely, if you get 1 percent worse each day for one year, you will decline nearly down to zero.",
        vi: "Ngược lại, nếu bạn tệ đi 1% mỗi ngày trong một năm, bạn sẽ thụt lùi gần như về con số không tròn trĩnh."
      },
      {
        id: 8,
        en: "What starts as a small win or a minor setback accumulates into something much larger over time.",
        vi: "Những gì khởi đầu như một chiến thắng nhỏ hay một cú sẩy chân không đáng kể sẽ tích tụ thành một điều gì đó khổng lồ hơn rất nhiều theo thời gian."
      },
      {
        id: 9,
        en: "Habits are the compound interest of self-improvement. The same way that money multiplies through compound interest, the effects of your habits multiply as you repeat them.",
        vi: "Thói quen chính là lãi kép của sự tự phát triển bản thân. Giống hệt như cách tiền bạc sinh sôi nảy nở qua lãi kép, tác động từ các thói quen của bạn sẽ nhân lên khi bạn lặp lại chúng."
      },
      {
        id: 10,
        en: "They seem to make little difference on any given day, and yet the impact they deliver over months and years can be enormous.",
        vi: "Chúng dường như chẳng tạo ra khác biệt gì vào bất kỳ ngày cụ thể nào, vậy mà tác động mà chúng đem lại qua nhiều tháng và nhiều năm có thể lớn lao đến không ngờ."
      },
      {
        id: 11,
        en: "You do not rise to the level of your goals. You fall to the level of your systems.",
        vi: "Bạn không hề vươn lên tới tầm cao của mục tiêu bạn đặt ra. Bạn luôn rơi xuống ngang bằng với trình độ của hệ thống thói quen bạn xây dựng."
      }
    ],
    keyVocabulary: [
      {
        word: 'Overestimate',
        ipa: '/ˌəʊ.vərˈes.tɪ.meɪt/',
        type: 'v',
        meaning: 'Đánh giá quá cao, thổi phồng quá mức',
        contextSentence: 'Easy to overestimate the importance of one defining moment.'
      },
      {
        word: 'Underestimate',
        ipa: '/ˌʌn.dərˈes.tɪ.meɪt/',
        type: 'v',
        meaning: 'Đánh giá quá thấp, coi nhẹ',
        contextSentence: 'Underestimate the value of making small improvements.'
      },
      {
        word: 'Astounding',
        ipa: '/əˈstaʊn.dɪŋ/',
        type: 'adj',
        meaning: 'Kinh ngạc, sửng sốt đến sững sờ',
        contextSentence: 'The difference a tiny improvement can make is astounding.'
      },
      {
        word: 'Compound interest',
        ipa: '/ˈkɒm.paʊnd ˈɪn.trəst/',
        type: 'n',
        meaning: 'Lãi kép (kỳ quan thứ tám sinh sôi giá trị)',
        contextSentence: 'Habits are the compound interest of self-improvement.'
      },
      {
        word: 'Accumulates',
        ipa: '/əˈkjuː.mjə.leɪts/',
        type: 'v',
        meaning: 'Tích tụ, dồn tụ theo thời gian',
        contextSentence: 'Accumulates into something much larger over time.'
      }
    ],
    quiz: [
      {
        question: "If you improve by 1% each day for an entire year, how much better will you become?",
        options: [
          "2 times better",
          "5 times better",
          "37 times better",
          "100 times better"
        ],
        correctAnswer: 2,
        explanation: "Công thức toán học 1.01^365 ≈ 37.78, nghĩa là bạn sẽ tiến bộ gấp gần 38 lần ('thirty-seven times better')."
      },
      {
        question: "What financial concept does James Clear compare habits to?",
        options: [
          "Stock market crash",
          "Compound interest",
          "Real estate inflation",
          "Lottery tickets"
        ],
        correctAnswer: 1,
        explanation: "Tác giả so sánh thói quen với lãi kép: 'Habits are the compound interest of self-improvement'."
      },
      {
        question: "According to the famous takeaway, what dictates where a person ends up?",
        options: [
          "The ambition of their dreams",
          "The level of their systems and daily habits",
          "Pure natural talent and luck",
          "How many books they own"
        ],
        correctAnswer: 1,
        explanation: "Quy luật bất biến: 'You do not rise to the level of your goals. You fall to the level of your systems'."
      }
    ]
  },
  {
    id: 'chrono-key',
    title: 'The Chrono Key: Protocol 2088',
    titleVi: 'Chìa Khóa Thời Không: Giao thức 2088',
    author: 'Elena Vance',
    genre: 'Sci-Fi',
    level: 'B2',
    readTimeMins: 6,
    coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=800',
    tagline: 'Khi thời gian không còn là một đường thẳng, tương lai nằm trong tay người dám viết lại quá khứ.',
    summaryVi: 'Năm 2088 tại Tân Neo-Tokyo, kỹ sư mạng Leo phát hiện một dòng mã lượng tử cổ xưa bị chôn vùi trong vệ tinh trinh sát, hé lộ nghịch lý thời gian đe dọa xóa sổ mạng lưới ý thức nhân loại.',
    sentences: [
      {
        id: 1,
        en: "Neon rain streaked the towering crystalline spires of Neo-Tokyo as sirens wailed in the distant lower sectors.",
        vi: "Mưa neon rạch ngang những ngọn tháp pha lê chọc trời của Neo-Tokyo khi tiếng còi báo động gào rú từ các khu vực phía dưới xa xăm."
      },
      {
        id: 2,
        en: "High above the clouds in Observatory Station Alpha, Leo sat illuminated only by the faint azure glow of holographic monitors.",
        vi: "Tít trên những tầng mây tại Đài quan sát Alpha, Leo ngồi với ánh sáng duy nhất hắt lên từ luồng hào quang xanh biếc mờ ảo của các màn hình ba chiều."
      },
      {
        id: 3,
        en: "'System anomaly detected in Sector 7,' whispered AIDA, the quantum artificial intelligence interface.",
        vi: "'Phát hiện dị thường hệ thống tại Phân khu 7,' AIDA, giao diện trí tuệ nhân tạo lượng tử, khẽ thì thầm thông báo."
      },
      {
        id: 4,
        en: "'It appears to be an encrypted data fragment originating from eighty years in the past.'",
        vi: "'Dường như đó là một mảnh dữ liệu đã được mã hóa có nguồn gốc từ tám mươi năm trước trong quá khứ.'"
      },
      {
        id: 5,
        en: "Leo's fingers danced across the sensory keyboard, bypassing firewall after firewall with mechanical precision.",
        vi: "Những ngón tay của Leo thoăn thoắt lướt trên bàn phím cảm biến, vượt qua hết tường lửa này đến tường lửa khác với độ chính xác cơ học hoàn hảo."
      },
      {
        id: 6,
        en: "What materialized before his eyes was not corrupt debris, but a coherent mathematical sequence—a temporal key.",
        vi: "Thứ hiện ra trước mắt anh không phải là rác dữ liệu hỏng hóc, mà là một chuỗi toán học mạch lạc—một chiếc chìa khóa thời không."
      },
      {
        id: 7,
        en: "'This code was authored by Dr. Cynthia Vance in 2008,' Leo muttered, feeling an icy chill run down his spine.",
        vi: "'Dòng mã này do Tiến sĩ Cynthia Vance viết vào năm 2008,' Leo lẩm bẩm, cảm nhận một luồng hơi lạnh buốt chạy dọc sống lưng."
      },
      {
        id: 8,
        en: "'She predicted the collapse of the global neural grid a full century before our modern society even conceived it.'",
        vi: "'Bà ấy đã dự đoán trước sự sụp đổ của mạng nơ-ron thần kinh toàn cầu trước cả một thế kỷ khi mà xã hội hiện đại của chúng ta còn chưa từng mường tượng ra nó.'"
      },
      {
        id: 9,
        en: "'Leo, incoming breach warning!' AIDA's synthetic tone sharpened with unprecedented urgency. 'The Enforcers have locked onto our signal!'",
        vi: "'Leo, cảnh báo xâm nhập khẩn cấp!' Giọng nói nhân tạo của AIDA đanh lại với sự khẩn cấp chưa từng thấy. 'Lực lượng Thi hành án đã khóa được tín hiệu của chúng ta rồi!'"
      },
      {
        id: 10,
        en: "Without hesitation, Leo grabbed the portable neural drive and initiated the Chrono Protocol.",
        vi: "Không hề do dự, Leo vồ lấy ổ đĩa nơ-ron di động và kích hoạt Giao thức Thời Không."
      },
      {
        id: 11,
        en: "The room dissolved into a blinding vortex of emerald photons, leaving behind only the echo of thunder and the promise of a rewritten destiny.",
        vi: "Căn phòng tan biến vào một cơn lốc xoáy chói lòa của những hạt photon màu ngọc lục bảo, chỉ để lại tiếng sấm rền vang và lời hứa hẹn về một số phận được viết lại."
      }
    ],
    keyVocabulary: [
      {
        word: 'Anomaly',
        ipa: '/əˈnɒm.ə.li/',
        type: 'n',
        meaning: 'Sự dị thường, hiện tượng bất thường',
        contextSentence: 'System anomaly detected in Sector 7.'
      },
      {
        word: 'Encrypted',
        ipa: '/ɪnˈkrɪp.tɪd/',
        type: 'adj / v-ed',
        meaning: 'Được mã hóa bảo mật',
        contextSentence: 'An encrypted data fragment originating from the past.'
      },
      {
        word: 'Precision',
        ipa: '/prɪˈsɪʒ.ən/',
        type: 'n',
        meaning: 'Độ chính xác tuyệt đối',
        contextSentence: 'Bypassing firewalls with mechanical precision.'
      },
      {
        word: 'Temporal',
        ipa: '/ˈtem.pər.əl/',
        type: 'adj',
        meaning: 'Thuộc về thời gian, thời không',
        contextSentence: 'A coherent mathematical sequence—a temporal key.'
      },
      {
        word: 'Unprecedented',
        ipa: '/ʌnˈpres.ɪ.den.tɪd/',
        type: 'adj',
        meaning: 'Chưa từng có tiền lệ, chưa từng thấy',
        contextSentence: 'Sharpened with unprecedented urgency.'
      }
    ],
    quiz: [
      {
        question: "Where did the encrypted data fragment in Sector 7 originate from?",
        options: [
          "A rival alien civilization",
          "Eighty years in the past (year 2008)",
          "A broken quantum microwave",
          "The Enforcers' headquarters"
        ],
        correctAnswer: 1,
        explanation: "Mảnh dữ liệu mã hóa bắt nguồn từ 80 năm trước trong quá khứ, do TS Cynthia Vance viết năm 2008."
      },
      {
        question: "What did Dr. Cynthia Vance predict a century ahead of her time?",
        options: [
          "The invention of flying cars",
          "The collapse of the global neural grid",
          "The discovery of a second sun",
          "The victory of Neo-Tokyo in the galactic cup"
        ],
        correctAnswer: 1,
        explanation: "Bà ấy đã dự đoán trước sự sụp đổ của mạng lưới nơ-ron thần kinh toàn cầu ('the collapse of the global neural grid')."
      },
      {
        question: "What happened when Leo initiated the Chrono Protocol?",
        options: [
          "The computer shut down and erased all files",
          "The room dissolved into an emerald vortex of photons",
          "The Enforcers arrested him immediately",
          "AIDA was deleted from the server"
        ],
        correctAnswer: 1,
        explanation: "Căn phòng tan biến vào cơn lốc hạt photon màu ngọc lục bảo ('dissolved into a blinding vortex of emerald photons')."
      }
    ]
  }
];
