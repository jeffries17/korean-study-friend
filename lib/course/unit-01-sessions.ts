import type { Session } from "./types"

/** Unit 1: five words and one idea a day, a song day in the middle, then the whole conversation. */
export const unit01Sessions: Session[] = [
  {
    title: "Say hello",
    canDo: "Greet someone, give your name and say you're glad to meet them.",
    words: ["u01-first-time", "u01-glad", "u01-name", "u01-person", "u01-who"],
    grammar: {
      conceptId: "u01-copula",
      title: "이에요 or 예요?",
      idea: "Both mean am, is or are, and stick straight onto the noun. Use 이에요 after a consonant and 예요 after a vowel.",
      examples: [
        { ko: "저는 미국 사람이에요.", en: "I'm American. (사람 ends in a consonant)" },
        { ko: "저는 알렉스예요.", en: "I'm Alex. (알렉스 ends in a vowel)" },
      ],
      drills: [
        { prompt: "저는 학생__.", answer: "이에요", distractors: ["예요"], gloss: "I'm a student." },
        { prompt: "이 사람은 제 친구__.", answer: "예요", distractors: ["이에요"], gloss: "This person is my friend." },
        { prompt: "저분은 누구__?", answer: "예요", distractors: ["이에요"], gloss: "Who is that person?" },
        { prompt: "한국은 처음__.", answer: "이에요", distractors: ["예요"], gloss: "It's my first time in Korea." },
      ],
    },
    exchange: {
      scene: "Minji walks up to you at an event in Seoul.",
      turns: [
        {
          partner: { ko: "안녕하세요. 처음 뵙겠습니다. 저는 김민지예요.", en: "Hello. How do you do? I'm Kim Minji." },
          prompt: "Say hello, say you're Alex, and say it's nice to meet her.",
          reply: { ko: "안녕하세요. 저는 알렉스예요. 만나서 반가워요.", en: "Hello. I'm Alex. Nice to meet you." },
        },
        {
          partner: { ko: "저도 반가워요. 한국은 처음이에요?", en: "Nice to meet you too. Is this your first time in Korea?" },
          prompt: "Say yes, it's your first time.",
          reply: { ko: "네, 처음이에요.", en: "Yes, it's my first time." },
        },
      ],
    },
    write: {
      prompt: "Write two sentences: your name, and that you're glad to meet them.",
      example: { ko: "저는 알렉스예요. 만나서 반가워요.", en: "I'm Alex. Nice to meet you." },
    },
  },
  {
    title: "Where you're from",
    canDo: "Say where you're from and where you live, and ask the same back.",
    words: ["u01-country", "u01-usa", "u01-korea", "u01-france", "u01-live"],
    grammar: {
      conceptId: "u01-topic",
      title: "은/는: what you're talking about",
      idea: "은/는 sets the topic, like \"as for me…\". Use 은 after a consonant and 는 after a vowel. It also turns a question back on someone.",
      examples: [
        { ko: "저는 프랑스에 살아요.", en: "I live in France." },
        { ko: "민지 씨는 어디에 살아요?", en: "And where do you live, Minji?" },
      ],
      drills: [
        { prompt: "제 이름__ 알렉스예요.", answer: "은", distractors: ["는"], gloss: "My name is Alex." },
        { prompt: "저__ 미국 사람이에요.", answer: "는", distractors: ["은"], gloss: "I'm American." },
        { prompt: "미국__ 아주 커요.", answer: "은", distractors: ["는"], gloss: "The United States is very big." },
        { prompt: "우리 나라__ 커요.", answer: "는", distractors: ["은"], gloss: "Our country is big." },
      ],
    },
    exchange: {
      scene: "Minji wants to know where you come from.",
      turns: [
        {
          partner: { ko: "알렉스 씨는 어느 나라 사람이에요?", en: "What nationality are you, Alex?" },
          prompt: "Say you're American.",
          reply: { ko: "저는 미국 사람이에요.", en: "I'm American." },
        },
        {
          partner: { ko: "미국에 살아요?", en: "Do you live in the United States?" },
          prompt: "Say no, you live in France.",
          reply: { ko: "아니요, 프랑스에 살아요.", en: "No, I live in France." },
        },
        {
          partner: { ko: "아, 그래요?", en: "Oh, really?" },
          prompt: "Ask Minji where she lives.",
          reply: { ko: "민지 씨는 어디에 살아요?", en: "Where do you live, Minji?" },
        },
      ],
    },
    write: {
      prompt: "Write where you're from and where you live. Start with 저는.",
      example: { ko: "저는 미국 사람이에요. 지금 프랑스에 살아요.", en: "I'm American. I live in France now." },
    },
  },
  {
    title: "What you do",
    canDo: "Say what your job is and offer your business card.",
    words: ["u01-job", "u01-company", "u01-office-worker", "u01-work", "u01-business-card"],
    grammar: {
      conceptId: "u01-subject",
      title: "이/가: pointing something out",
      idea: "이/가 marks the thing you're asking about or pointing out. Use 이 after a consonant and 가 after a vowel. It's the usual choice with 뭐예요, 있어요 and 없어요.",
      examples: [
        { ko: "직업이 뭐예요?", en: "What is your job?" },
        { ko: "회사가 어디에 있어요?", en: "Where is your company?" },
      ],
      drills: [
        { prompt: "이름__ 뭐예요?", answer: "이", distractors: ["가"], gloss: "What is your name?" },
        { prompt: "프랑스 친구__ 있어요.", answer: "가", distractors: ["이"], gloss: "I have a French friend." },
        { prompt: "명함__ 있어요?", answer: "이", distractors: ["가"], gloss: "Do you have a business card?" },
        { prompt: "회사__ 어디에 있어요?", answer: "가", distractors: ["이"], gloss: "Where is your company?" },
      ],
    },
    exchange: {
      scene: "The conversation turns to work.",
      turns: [
        {
          partner: { ko: "알렉스 씨는 직업이 뭐예요?", en: "What do you do, Alex?" },
          prompt: "Say you work at a cosmetics company (화장품 회사).",
          reply: { ko: "저는 화장품 회사에서 일해요.", en: "I work at a cosmetics company." },
        },
        {
          partner: { ko: "정말요? 저도 화장품 회사에서 일해요!", en: "Really? I work at a cosmetics company too!" },
          prompt: "Offer her your business card.",
          reply: { ko: "아, 그래요? 이건 제 명함이에요.", en: "Oh, really? This is my business card." },
        },
        {
          partner: { ko: "감사합니다. 회사가 어디에 있어요?", en: "Thank you. Where is your company?" },
          prompt: "Say it's in France.",
          reply: { ko: "프랑스에 있어요.", en: "It's in France." },
        },
      ],
    },
    write: {
      prompt: "Write what you do and where you work.",
      example: { ko: "저는 회사원이에요. 화장품 회사에서 일해요.", en: "I'm an office worker. I work at a cosmetics company." },
    },
  },
  {
    title: "Song day",
    canDo: "Pick a few words out of a real Korean song.",
    words: [],
    song: {
      first: "Play it once without reading anything. Just enjoy it and get the melody.",
      again: "Play it again and listen for 나는. It's the casual way to say 저는, \"as for me\", and it's in the title too.",
    },
  },
  {
    title: "People you know",
    canDo: "Say who someone is, and who they aren't.",
    words: ["u01-friend", "u01-student", "u01-teacher", "u01-doctor", "u01-meet"],
    grammar: {
      title: "Saying what something isn't",
      idea: "To say someone or something is not a thing, put 이/가 after the noun and then 아니에요. The same consonant and vowel rule applies.",
      examples: [
        { ko: "저는 학생이 아니에요.", en: "I'm not a student." },
        { ko: "저는 의사가 아니에요.", en: "I'm not a doctor." },
      ],
      drills: [
        { prompt: "저는 회사원이 __.", answer: "아니에요", distractors: ["이에요", "없어요"], gloss: "I'm not an office worker." },
        { prompt: "저는 의사__ 아니에요.", answer: "가", distractors: ["이", "예요"], gloss: "I'm not a doctor." },
        { prompt: "제 친구는 선생님__ 아니에요.", answer: "이", distractors: ["가", "이에요"], gloss: "My friend isn't a teacher." },
      ],
    },
    exchange: {
      scene: "Minji sees you wave to someone across the room.",
      turns: [
        {
          partner: { ko: "저 사람은 누구예요?", en: "Who is that person?" },
          prompt: "Say it's your friend.",
          reply: { ko: "제 친구예요.", en: "That's my friend." },
        },
        {
          partner: { ko: "친구도 회사원이에요?", en: "Is your friend an office worker too?" },
          prompt: "Say no, they aren't an office worker. They're a teacher.",
          reply: { ko: "아니요, 회사원이 아니에요. 선생님이에요.", en: "No, not an office worker. A teacher." },
        },
        {
          partner: { ko: "어디에서 만났어요?", en: "Where did you meet?" },
          prompt: "Say you met in France.",
          reply: { ko: "프랑스에서 만났어요.", en: "We met in France." },
        },
      ],
    },
    write: {
      prompt: "Write about a friend: one thing they are, and one thing they aren't.",
      example: { ko: "제 친구는 의사예요. 학생이 아니에요.", en: "My friend is a doctor. They aren't a student." },
    },
  },
  {
    title: "Your family",
    canDo: "Talk about the people in your family and what they have in common.",
    words: ["u01-family", "u01-parents", "u01-younger-sibling", "u01-child", "u01-age"],
    grammar: {
      conceptId: "u01-too",
      title: "도: too, also",
      idea: "도 means too. It takes the place of 은/는, 이/가 and 을/를, so you never use them together. It goes after 에 and 에서.",
      examples: [
        { ko: "동생도 회사원이에요.", en: "My younger sibling is an office worker too." },
        { ko: "토요일에도 일해요.", en: "I work on Saturdays too." },
      ],
      drills: [
        { prompt: "저__ 회사원이에요.", answer: "도", distractors: ["는도", "가"], gloss: "I'm an office worker too." },
        { prompt: "부모님__ 미국에 계세요.", answer: "도", distractors: ["은도", "을"], gloss: "My parents are in the United States too." },
        { prompt: "토요일__ 일했어요.", answer: "에도", distractors: ["도에", "를"], gloss: "I worked on Saturday too." },
      ],
    },
    exchange: {
      scene: "Over coffee, Minji asks about your family.",
      turns: [
        {
          partner: { ko: "가족이 어디에 있어요?", en: "Where is your family?" },
          prompt: "Say your family is in the United States.",
          reply: { ko: "가족은 미국에 있어요.", en: "My family is in the United States." },
        },
        {
          partner: { ko: "동생이 있어요?", en: "Do you have a younger sibling?" },
          prompt: "Say yes, you have one.",
          reply: { ko: "네, 동생이 한 명 있어요.", en: "Yes, I have one younger sibling." },
        },
        {
          partner: { ko: "동생도 프랑스에 살아요?", en: "Does your sibling live in France too?" },
          prompt: "Say no, they live in the United States.",
          reply: { ko: "아니요, 동생은 미국에 살아요.", en: "No, my sibling lives in the United States." },
        },
      ],
    },
    write: {
      prompt: "Write about two people in your family who have something in common. Use 도.",
      example: { ko: "동생은 미국에 살아요. 부모님도 미국에 계세요.", en: "My younger sibling lives in the United States. My parents are there too." },
    },
  },
  {
    title: "Keep in touch",
    canDo: "Talk about learning Korean and swap phone numbers.",
    words: ["u01-korean", "u01-english", "u01-introduce", "u01-we", "u01-phone-number"],
    grammar: {
      title: "은/는, 이/가 or 도?",
      idea: "은/는 is for the topic, 이/가 is for the thing you ask about or point out, and 도 adds one more. Now choose between all three.",
      examples: [
        { ko: "전화번호가 뭐예요?", en: "What is your phone number? (asking about it)" },
        { ko: "한국어는 어려워요.", en: "Korean is difficult. (as for Korean)" },
      ],
      drills: [
        { prompt: "이름__ 뭐예요?", answer: "이", distractors: ["을", "도"], gloss: "What is your name?" },
        { prompt: "저는 회사원이에요. 동생__ 회사원이에요.", answer: "도", distractors: ["이", "은"], gloss: "I'm an office worker. My younger sibling is one too." },
        { prompt: "저__ 알렉스예요.", answer: "는", distractors: ["가", "도"], gloss: "I'm Alex. (introducing yourself)" },
        { prompt: "오늘은 시간__ 없어요.", answer: "이", distractors: ["을", "도"], gloss: "I don't have time today." },
      ],
    },
    exchange: {
      scene: "It's time to go, and Minji wants to stay in touch.",
      turns: [
        {
          partner: { ko: "한국어를 잘해요!", en: "Your Korean is good!" },
          prompt: "Say not at all, it's still difficult, but it's fun.",
          reply: { ko: "아니에요. 아직 어려워요. 그런데 재미있어요.", en: "Not at all. It's still difficult. But it's fun." },
        },
        {
          partner: { ko: "우리 회사를 소개하고 싶어요. 내일 시간이 있어요?", en: "I'd like to introduce our company. Do you have time tomorrow?" },
          prompt: "Say yes, you have time.",
          reply: { ko: "네, 시간이 있어요.", en: "Yes, I have time." },
        },
        {
          partner: { ko: "좋아요! 전화번호가 뭐예요?", en: "Great! What is your phone number?" },
          prompt: "Show her your number and say this is it.",
          reply: { ko: "이건 제 전화번호예요.", en: "This is my phone number." },
        },
      ],
    },
    write: {
      prompt: "Write about learning Korean: that you're learning it, and what it's like.",
      example: { ko: "저는 한국어를 배워요. 어려워요. 그런데 재미있어요.", en: "I'm learning Korean. It's difficult. But it's fun." },
    },
  },
  {
    title: "The whole conversation",
    canDo: "Meet someone new and keep the conversation going from hello to goodbye.",
    words: [],
    exchange: {
      scene: "You meet Minji for the first time. This time, do all of it without help.",
      turns: [
        {
          partner: { ko: "안녕하세요. 처음 뵙겠습니다. 저는 김민지예요.", en: "Hello. How do you do? I'm Kim Minji." },
          prompt: "Introduce yourself.",
          reply: { ko: "안녕하세요. 저는 알렉스예요. 만나서 반가워요.", en: "Hello. I'm Alex. Nice to meet you." },
        },
        {
          partner: { ko: "저도 반가워요. 알렉스 씨는 어느 나라 사람이에요?", en: "Nice to meet you too. What nationality are you, Alex?" },
          prompt: "Answer, then ask if she lives in Seoul.",
          reply: { ko: "미국 사람이에요. 민지 씨는 서울에 살아요?", en: "I'm American. Do you live in Seoul, Minji?" },
        },
        {
          partner: { ko: "네, 서울에 살아요. 알렉스 씨는 직업이 뭐예요?", en: "Yes, I live in Seoul. What do you do, Alex?" },
          prompt: "Say where you work.",
          reply: { ko: "저는 화장품 회사에서 일해요.", en: "I work at a cosmetics company." },
        },
        {
          partner: { ko: "정말요? 저도 화장품 회사에서 일해요!", en: "Really? I work at a cosmetics company too!" },
          prompt: "React, and offer your card.",
          reply: { ko: "아, 그래요? 이건 제 명함이에요.", en: "Oh, really? This is my business card." },
        },
        {
          partner: { ko: "감사합니다. 한국어를 잘해요!", en: "Thank you. Your Korean is good!" },
          prompt: "Be modest about it.",
          reply: { ko: "아니에요. 아직 어려워요. 그런데 재미있어요.", en: "Not at all. It's still difficult. But it's fun." },
        },
      ],
    },
    speaking: true,
    write: {
      prompt: "Write a short introduction you could really use: your name, where you're from, where you live and what you do.",
      example: {
        ko: "안녕하세요. 저는 알렉스예요. 미국 사람이에요. 프랑스에 살아요. 화장품 회사에서 일해요.",
        en: "Hello. I'm Alex. I'm American. I live in France. I work at a cosmetics company.",
      },
    },
  },
]
