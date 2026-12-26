import type { CourseWord, Frame, UnitContent } from "./types"
import { unit01Sessions } from "./unit-01-sessions"

type FrameTuple = [ko: string, en: string, grammar: string]

function word(
  id: string,
  korean: string,
  english: string,
  kind: CourseWord["kind"],
  frames: [FrameTuple, FrameTuple, FrameTuple, FrameTuple]
): CourseWord {
  return {
    id: `u01-${id}`,
    korean,
    english,
    kind,
    frames: frames.map(([ko, en, grammar]) => ({ ko, en, grammar })) as [Frame, Frame, Frame, Frame],
  }
}

const words: CourseWord[] = [
  word("name", "이름", "name", "thing", [
    ["제 {이름}은 알렉스예요.", "My name is Alex.", "은/는"],
    ["{이름}이 뭐예요?", "What is your name?", "이/가"],
    ["여기에 {이름}을 써 주세요.", "Please write your name here.", "을/를"],
    ["그 사람 {이름}도 알아요.", "I know that person's name too.", "도"],
  ]),
  word("person", "사람", "person", "person", [
    ["저는 미국 {사람}이에요.", "I'm American.", "이에요/예요"],
    ["저 {사람}은 누구예요?", "Who is that person?", "은/는"],
    ["한국 {사람}을 만났어요.", "I met a Korean person.", "past"],
    ["{사람}이 많아요.", "There are a lot of people.", "이/가"],
  ]),
  word("friend", "친구", "friend", "person", [
    ["이 사람은 제 {친구}예요.", "This person is my friend.", "이에요/예요"],
    ["{친구}도 한국어를 배워요.", "My friend is learning Korean too.", "도"],
    ["내일 {친구}를 만날 거예요.", "I'm going to meet a friend tomorrow.", "future"],
    ["어제 {친구}하고 저녁을 먹었어요.", "I had dinner with a friend yesterday.", "past"],
  ]),
  word("office-worker", "회사원", "office worker", "person", [
    ["저는 {회사원}이에요.", "I'm an office worker.", "이에요/예요"],
    ["제 동생도 {회사원}이에요.", "My younger sibling is an office worker too.", "도"],
    ["저는 {회사원}이 아니에요.", "I'm not an office worker.", "이/가 아니에요"],
    ["작년까지 {회사원}이었어요.", "I was an office worker until last year.", "past"],
  ]),
  word("student", "학생", "student", "person", [
    ["{학생}이에요?", "Are you a student?", "이에요/예요"],
    ["저는 {학생}이 아니에요.", "I'm not a student.", "이/가 아니에요"],
    ["{학생}들이 도서관에서 공부해요.", "The students are studying at the library.", "에서"],
    ["그때는 {학생}이었어요.", "I was a student then.", "past"],
  ]),
  word("teacher", "선생님", "teacher", "person", [
    ["우리 {선생님}은 한국 사람이에요.", "Our teacher is Korean.", "은/는"],
    ["{선생님}이 천천히 말해요.", "The teacher speaks slowly.", "이/가"],
    ["{선생님}한테 질문했어요.", "I asked the teacher a question.", "past"],
    ["내일 {선생님}을 만날 거예요.", "I'm going to meet the teacher tomorrow.", "future"],
  ]),
  word("doctor", "의사", "doctor", "person", [
    ["제 친구는 {의사}예요.", "My friend is a doctor.", "이에요/예요"],
    ["그 사람도 {의사}예요.", "That person is a doctor too.", "도"],
    ["{의사}가 병원에서 일해요.", "The doctor works at a hospital.", "에서"],
    ["어제 {의사}를 만났어요.", "I saw a doctor yesterday.", "past"],
  ]),
  word("job", "직업", "job, occupation", "thing", [
    ["{직업}이 뭐예요?", "What is your job?", "이/가"],
    ["제 {직업}은 재미있어요.", "My job is interesting.", "은/는"],
    ["어떤 {직업}을 좋아해요?", "What kind of job do you like?", "을/를"],
    ["새 {직업}을 찾고 싶어요.", "I want to find a new job.", "-고 싶어요"],
  ]),
  word("company", "회사", "company, office", "place", [
    ["우리 {회사}는 작아요.", "Our company is small.", "은/는"],
    ["{회사} 이름이 뭐예요?", "What is your company's name?", "이/가"],
    ["아침에 {회사}에 가요.", "I go to the office in the morning.", "에"],
    ["작은 {회사}에서 일했어요.", "I worked at a small company.", "past"],
  ]),
  word("country", "나라", "country", "place", [
    ["어느 {나라} 사람이에요?", "What nationality are you?", "이에요/예요"],
    ["우리 {나라}는 커요.", "Our country is big.", "은/는"],
    ["다른 {나라}에서도 일했어요.", "I've worked in another country too.", "도"],
    ["그 {나라}에 갈 거예요.", "I'm going to go to that country.", "future"],
  ]),
  word("usa", "미국", "the United States", "place", [
    ["{미국} 사람이에요?", "Are you American?", "이에요/예요"],
    ["{미국}은 아주 커요.", "The United States is very big.", "은/는"],
    ["{미국}에서 왔어요.", "I came from the United States.", "에서"],
    ["가족이 {미국}에 있어요.", "My family is in the United States.", "에"],
  ]),
  word("korea", "한국", "Korea", "place", [
    ["{한국} 음식을 좋아해요.", "I like Korean food.", "을/를"],
    ["{한국}은 지금 몇 시예요?", "What time is it in Korea now?", "은/는"],
    ["가을에 {한국}에 갈 거예요.", "I'm going to go to Korea in the fall.", "future"],
    ["{한국}에서 친구를 만날 거예요.", "I'm going to meet a friend in Korea.", "에서"],
  ]),
  word("france", "프랑스", "France", "place", [
    ["{프랑스} 친구가 있어요.", "I have a French friend.", "이/가"],
    ["저는 {프랑스}에 살아요.", "I live in France.", "에"],
    ["{프랑스}도 지금 겨울이에요.", "It's winter in France now too.", "도"],
    ["{프랑스}에서 한국까지 멀어요.", "It's far from France to Korea.", "에서/까지"],
  ]),
  word("korean", "한국어", "Korean language", "thing", [
    ["{한국어}를 배워요.", "I'm learning Korean.", "을/를"],
    ["{한국어}가 어려워요.", "Korean is difficult.", "이/가"],
    ["{한국어}도 재미있어요.", "Korean is fun too.", "도"],
    ["{한국어}를 조금 할 수 있어요.", "I can speak a little Korean.", "-(으)ㄹ 수 있어요"],
  ]),
  word("english", "영어", "English language", "thing", [
    ["제 친구는 {영어} 선생님이에요.", "My friend is an English teacher.", "이에요/예요"],
    ["그 사람은 {영어}도 잘해요.", "That person speaks English well too.", "도"],
    ["{영어}로 말할 수 있어요?", "Can you say it in English?", "-(으)ㄹ 수 있어요"],
    ["작년에 {영어}를 가르쳤어요.", "I taught English last year.", "past"],
  ]),
  word("family", "가족", "family", "person", [
    ["우리 {가족}은 네 명이에요.", "There are four people in our family.", "은/는"],
    ["{가족}을 자주 만나요.", "I see my family often.", "을/를"],
    ["{가족}이 보고 싶어요.", "I miss my family.", "-고 싶어요"],
    ["{가족}하고 여행할 거예요.", "I'm going to travel with my family.", "future"],
  ]),
  word("parents", "부모님", "parents (respectful)", "person", [
    ["{부모님}은 미국에 계세요.", "My parents are in the United States.", "은/는"],
    ["주말에 {부모님}을 만나요.", "I see my parents on the weekend.", "을/를"],
    ["어제 {부모님}께 전화했어요.", "I called my parents yesterday.", "past"],
    ["{부모님}도 한국에 가실 거예요.", "My parents are going to go to Korea too.", "future"],
  ]),
  word("younger-sibling", "동생", "younger sibling", "person", [
    ["{동생}이 있어요?", "Do you have a younger sibling?", "이/가"],
    ["제 {동생}은 학생이에요.", "My younger sibling is a student.", "은/는"],
    ["{동생}도 운동을 좋아해요.", "My younger sibling likes exercise too.", "도"],
    ["{동생}한테 선물을 줬어요.", "I gave my younger sibling a gift.", "past"],
  ]),
  word("child", "아이", "child", "person", [
    ["{아이}가 두 명 있어요.", "I have two children.", "이/가"],
    ["그 {아이}는 몇 살이에요?", "How old is that child?", "은/는"],
    ["{아이}들이 공원에서 놀아요.", "The children are playing in the park.", "에서"],
    ["{아이}도 같이 갈 거예요.", "The child is going to come along too.", "future"],
  ]),
  word("age", "나이", "age", "thing", [
    ["{나이}가 어떻게 되세요?", "How old are you? (respectful)", "이/가"],
    ["제 {나이}는 비밀이에요.", "My age is a secret.", "은/는"],
    ["우리는 {나이}가 같아요.", "We're the same age.", "이/가"],
    ["그 사람이 제 {나이}를 물어봤어요.", "That person asked my age.", "past"],
  ]),
  word("live", "살다", "to live", "verb", [
    ["어디에 {살아요}?", "Where do you live?", "present"],
    ["작년에 미국에 {살았어요}.", "I lived in the United States last year.", "past"],
    ["서울에 {살고 싶어요}.", "I want to live in Seoul.", "-고 싶어요"],
    ["내년에 한국에 {살 거예요}.", "I'm going to live in Korea next year.", "future"],
  ]),
  word("work", "일하다", "to work", "verb", [
    ["어디에서 {일해요}?", "Where do you work?", "present"],
    ["토요일에도 {일했어요}.", "I worked on Saturday too.", "past"],
    ["내일도 {일할 거예요}.", "I'm going to work tomorrow too.", "future"],
    ["집에서 {일할 수 있어요}.", "I can work from home.", "-(으)ㄹ 수 있어요"],
  ]),
  word("introduce", "소개하다", "to introduce", "verb", [
    ["친구를 {소개하고 싶어요}.", "I want to introduce my friend.", "-고 싶어요"],
    ["어제 우리 회사를 {소개했어요}.", "I introduced our company yesterday.", "past"],
    ["가족을 {소개해 주세요}.", "Please introduce your family.", "-아/어 주세요"],
    ["한국어로 {소개할 수 있어요}.", "I can introduce myself in Korean.", "-(으)ㄹ 수 있어요"],
  ]),
  word("meet", "만나다", "to meet", "verb", [
    ["어디에서 {만나요}?", "Where are we meeting?", "present"],
    ["우리는 작년에 처음 {만났어요}.", "We first met last year.", "past"],
    ["내일 두 시에 {만날 거예요}.", "We're going to meet at two tomorrow.", "future"],
    ["다시 {만나고 싶어요}.", "I want to meet again.", "-고 싶어요"],
  ]),
  word("glad", "반갑다", "to be glad (to meet someone)", "verb", [
    ["만나서 {반가워요}.", "Nice to meet you.", "present"],
    ["저도 {반가워요}.", "Nice to meet you too.", "도"],
    ["만나서 {반갑습니다}.", "Nice to meet you. (formal)", "formal"],
    ["어제 정말 {반가웠어요}.", "It was really nice to see you yesterday.", "past"],
  ]),
  word("first-time", "처음", "first time, beginning", "other", [
    ["한국은 {처음}이에요.", "It's my first time in Korea.", "이에요/예요"],
    ["{처음} 뵙겠습니다.", "How do you do? (formal first meeting)", "formal"],
    ["여기 {처음} 왔어요.", "I've come here for the first time.", "past"],
    ["{처음}에는 어려웠어요.", "It was difficult at first.", "past"],
  ]),
  word("we", "우리", "we, our", "other", [
    ["{우리}는 친구예요.", "We're friends.", "은/는"],
    ["{우리} 집에 와요.", "Come to our place.", "에"],
    ["{우리}가 먼저 왔어요.", "We came first.", "이/가"],
    ["{우리}도 갈 거예요.", "We're going to go too.", "future"],
  ]),
  word("who", "누구", "who", "other", [
    ["저분은 {누구}예요?", "Who is that person? (respectful)", "이에요/예요"],
    ["오늘 {누구}를 만나요?", "Who are you meeting today?", "을/를"],
    ["{누구}하고 갔어요?", "Who did you go with?", "past"],
    ["{누구}한테 전화할 거예요?", "Who are you going to call?", "future"],
  ]),
  word("business-card", "명함", "business card", "thing", [
    ["제 {명함}이에요.", "This is my business card.", "이에요/예요"],
    ["{명함}이 있어요?", "Do you have a business card?", "이/가"],
    ["{명함}도 주세요.", "Please give me your business card too.", "도"],
    ["그분한테 {명함}을 받았어요.", "I got a business card from that person.", "past"],
  ]),
  word("phone-number", "전화번호", "phone number", "thing", [
    ["{전화번호}가 뭐예요?", "What is your phone number?", "이/가"],
    ["이건 제 {전화번호}예요.", "This is my phone number.", "이에요/예요"],
    ["그 사람 {전화번호}를 몰라요.", "I don't know that person's phone number.", "을/를"],
    ["회사 {전화번호}도 알아요?", "Do you know the company's phone number too?", "도"],
  ]),
]

export const unit01: UnitContent = {
  goal: "Introduce yourself, your work and the people around you, and ask others about theirs.",
  sessions: unit01Sessions,
  words,
  grammar: [
    {
      id: "u01-copula",
      title: "To be: 이에요/예요",
      explanation:
        "이에요/예요 means am, is or are, and attaches straight to a noun. Use 이에요 after a consonant and 예요 after a vowel. To say something is not so, use [noun]+이/가 아니에요.",
      pattern: "[noun]+이에요/예요",
      drills: [
        { prompt: "저는 학생__. (I'm a student.)", answer: "이에요", distractors: ["예요", "이", "을"], gloss: "저는 학생이에요. — I'm a student. (학생 ends in a consonant)" },
        { prompt: "이 사람은 제 친구__. (This person is my friend.)", answer: "예요", distractors: ["이에요", "가", "를"], gloss: "이 사람은 제 친구예요. — This person is my friend. (친구 ends in a vowel)" },
        { prompt: "제 명함__. (This is my business card.)", answer: "이에요", distractors: ["예요", "은", "을"], gloss: "제 명함이에요. — This is my business card." },
        { prompt: "저분은 누구__? (Who is that person?)", answer: "예요", distractors: ["이에요", "는", "를"], gloss: "저분은 누구예요? — Who is that person?" },
        { prompt: "저는 의사가 __. (I'm not a doctor.)", answer: "아니에요", distractors: ["예요", "이에요", "없어요"], gloss: "저는 의사가 아니에요. — I'm not a doctor." },
      ],
    },
    {
      id: "u01-topic",
      title: "Topic marker 은/는",
      explanation:
        "은/는 marks what the sentence is about, like \"as for…\". Use 은 after a consonant and 는 after a vowel. It is also how you contrast two things.",
      pattern: "[topic]+은/는 …",
      drills: [
        { prompt: "제 이름__ 알렉스예요. (My name is Alex.)", answer: "은", distractors: ["는", "가", "를"], gloss: "제 이름은 알렉스예요. — My name is Alex." },
        { prompt: "저__ 회사원이에요. (I'm an office worker.)", answer: "는", distractors: ["은", "이", "을"], gloss: "저는 회사원이에요. — I'm an office worker." },
        { prompt: "우리 선생님__ 한국 사람이에요. (Our teacher is Korean.)", answer: "은", distractors: ["는", "가", "를"], gloss: "우리 선생님은 한국 사람이에요. — Our teacher is Korean." },
        { prompt: "우리 회사__ 작아요. (Our company is small.)", answer: "는", distractors: ["은", "이", "을"], gloss: "우리 회사는 작아요. — Our company is small." },
        { prompt: "오늘__ 목요일이에요. (Today is Thursday.)", answer: "은", distractors: ["는", "가", "를"], gloss: "오늘은 목요일이에요. — Today is Thursday." },
      ],
    },
    {
      id: "u01-subject",
      title: "Subject marker 이/가",
      explanation:
        "이/가 marks who or what does or is something, often as new information. Use 이 after a consonant and 가 after a vowel. It is the usual choice with 있어요, 없어요 and question words.",
      pattern: "[subject]+이/가 …",
      drills: [
        { prompt: "이름__ 뭐예요? (What is your name?)", answer: "이", distractors: ["가", "를", "는"], gloss: "이름이 뭐예요? — What is your name?" },
        { prompt: "프랑스 친구__ 있어요. (I have a French friend.)", answer: "가", distractors: ["이", "을", "은"], gloss: "프랑스 친구가 있어요. — I have a French friend." },
        { prompt: "직업__ 뭐예요? (What is your job?)", answer: "이", distractors: ["가", "를", "는"], gloss: "직업이 뭐예요? — What is your job?" },
        { prompt: "아이__ 두 명 있어요. (I have two children.)", answer: "가", distractors: ["이", "을", "은"], gloss: "아이가 두 명 있어요. — I have two children." },
        { prompt: "오늘은 시간__ 없어요. (I don't have time today.)", answer: "이", distractors: ["가", "를", "는"], gloss: "오늘은 시간이 없어요. — I don't have time today." },
      ],
    },
    {
      id: "u01-too",
      title: "Too, also: 도",
      explanation:
        "도 means too or also. It replaces 은/는, 이/가 and 을/를, but follows other particles such as 에 and 에서.",
      pattern: "[noun]+도 / [place]+에도",
      drills: [
        { prompt: "저__ 회사원이에요. (I'm an office worker too.)", answer: "도", distractors: ["는", "를", "에"], gloss: "저도 회사원이에요. — I'm an office worker too." },
        { prompt: "커피__ 주세요. (Coffee too, please.)", answer: "도", distractors: ["를", "가", "는"], gloss: "커피도 주세요. — Coffee too, please." },
        { prompt: "동생__ 한국어를 배워요. (My younger sibling is learning Korean too.)", answer: "도", distractors: ["이", "을", "은"], gloss: "동생도 한국어를 배워요. — My younger sibling is learning Korean too." },
        { prompt: "토요일에__ 일했어요. (I worked on Saturday too.)", answer: "도", distractors: ["를", "가", "서"], gloss: "토요일에도 일했어요. — I worked on Saturday too." },
        { prompt: "영어__ 할 수 있어요. (I can speak English too.)", answer: "도", distractors: ["를", "가", "는"], gloss: "영어도 할 수 있어요. — I can speak English too." },
      ],
    },
  ],
  dialogue: {
    scene: "You meet Minji, who also works in cosmetics, at an event in Seoul.",
    lines: [
      { speaker: "민지", ko: "안녕하세요. 처음 뵙겠습니다. 저는 김민지예요.", en: "Hello. How do you do? I'm Kim Minji." },
      { speaker: "알렉스", ko: "안녕하세요. 저는 알렉스예요. 만나서 반가워요.", en: "Hello. I'm Alex. Nice to meet you." },
      { speaker: "민지", ko: "저도 반가워요. 알렉스 씨는 어느 나라 사람이에요?", en: "Nice to meet you too. What nationality are you, Alex?" },
      { speaker: "알렉스", ko: "미국 사람이에요. 민지 씨는 서울에 살아요?", en: "I'm American. Do you live in Seoul, Minji?" },
      { speaker: "민지", ko: "네, 서울에 살아요. 알렉스 씨는 직업이 뭐예요?", en: "Yes, I live in Seoul. What do you do, Alex?" },
      { speaker: "알렉스", ko: "저는 화장품 회사에서 일해요.", en: "I work at a cosmetics company." },
      { speaker: "민지", ko: "정말요? 저도 화장품 회사에서 일해요!", en: "Really? I work at a cosmetics company too!" },
      { speaker: "알렉스", ko: "아, 그래요? 이건 제 명함이에요.", en: "Oh, really? This is my business card." },
      { speaker: "민지", ko: "감사합니다. 한국어를 잘해요!", en: "Thank you. Your Korean is good!" },
      { speaker: "알렉스", ko: "아니에요. 아직 어려워요. 그런데 재미있어요.", en: "Not at all. It's still difficult. But it's fun." },
    ],
  },
  speaking: [
    "Say your name, where you're from and where you live.",
    "Say what you do and where you work.",
    "Describe two people in your family with 은/는 and 도.",
    "Ask three questions you'd ask a new contact.",
    "Offer your business card and ask for theirs.",
  ],
}
