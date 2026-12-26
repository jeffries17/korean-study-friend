/** One day of the dated study plan sent in the daily email. */
export interface PlanDay {
  date: string // YYYY-MM-DD
  topic: string
  minutes: number
  words: [korean: string, english: string][]
  /** English sentences to write or say in Korean, with a model answer */
  write: [english: string, korean: string][]
  tip?: string
  /** Titles (or the start of titles) of the grammar concepts to drill */
  concepts?: string[]
}

/** Travel warm-up: 15-minute bursts, vocabulary first. */
const WARM_UP: PlanDay[] = [
  {
    date: "2026-12-26", topic: "Hangul and greetings", minutes: 15,
    words: [["안녕하세요", "hello"], ["감사합니다", "thank you"], ["네", "yes"], ["아니요", "no"], ["죄송합니다", "I'm sorry"], ["괜찮아요", "it's okay"], ["반갑습니다", "nice to meet you"], ["저", "I, me (polite)"]],
    write: [["Hello, I'm Alex.", "안녕하세요. 저는 알렉스예요."], ["Nice to meet you.", "반갑습니다."]],
    tip: "Read any Korean you can find aloud: a menu, a sign or a song title.",
  },
  {
    date: "2026-12-27", topic: "Hangul and polite basics", minutes: 15,
    words: [["이름", "name"], ["친구", "friend"], ["한국어", "Korean language"], ["미국", "the United States"], ["여기", "here"], ["거기", "there"], ["주세요", "please give me"], ["안녕히 가세요", "goodbye (to someone leaving)"]],
    write: [["What is your name?", "이름이 뭐예요?"], ["Water, please.", "물 주세요."]],
  },
  {
    date: "2026-12-28", topic: "Numbers 1 to 100 (일, 이, 삼)", minutes: 15,
    words: [["일, 이, 삼", "1, 2, 3"], ["사, 오, 육", "4, 5, 6"], ["칠, 팔, 구", "7, 8, 9"], ["십", "10"], ["이십", "20"], ["오십", "50"], ["백", "100"], ["전화번호", "phone number"]],
    write: [["35", "삼십오"], ["What is your phone number?", "전화번호가 뭐예요?"]],
    tip: "Say every number you see today, such as gates, rooms and prices.",
  },
  {
    date: "2026-12-29", topic: "Months and dates", minutes: 15,
    words: [["일월", "January"], ["유월", "June"], ["시월", "October"], ["십이월", "December"], ["월", "month (in dates)"], ["일", "day (in dates)"], ["며칠", "what date"], ["생일", "birthday"], ["언제", "when"]],
    write: [["What's the date today?", "오늘 며칠이에요?"], ["It's December 29.", "십이월 이십구일이에요."]],
    tip: "June and October drop a sound: 유월, not 육월, and 시월, not 십월.",
  },
  {
    date: "2026-12-30", topic: "Days of the week", minutes: 15,
    words: [["월요일", "Monday"], ["화요일", "Tuesday"], ["수요일", "Wednesday"], ["목요일", "Thursday"], ["금요일", "Friday"], ["토요일", "Saturday"], ["일요일", "Sunday"], ["어제", "yesterday"], ["오늘", "today"], ["내일", "tomorrow"]],
    write: [["What day is it today?", "오늘 무슨 요일이에요?"], ["Tomorrow is Thursday.", "내일은 목요일이에요."]],
  },
  {
    date: "2026-12-31", topic: "Numbers 1 to 10 (하나, 둘, 셋)", minutes: 15,
    words: [["하나, 둘", "one, two"], ["셋, 넷", "three, four"], ["다섯, 여섯", "five, six"], ["일곱, 여덟", "seven, eight"], ["아홉, 열", "nine, ten"], ["몇", "how many"], ["새해", "new year"], ["새해 복 많이 받으세요", "Happy New Year"]],
    write: [["Happy New Year!", "새해 복 많이 받으세요!"], ["Count backwards from ten.", "열, 아홉, 여덟, 일곱, 여섯, 다섯, 넷, 셋, 둘, 하나"]],
  },
  {
    date: "2027-01-01", topic: "Counting things, people and drinks", minutes: 15,
    words: [["한 개", "one thing"], ["두 개", "two things"], ["세 명", "three people"], ["네 명", "four people"], ["한 잔", "one glass or cup"], ["한 병", "one bottle"], ["한 번", "one time"], ["몇 명", "how many people"]],
    write: [["Two coffees, please.", "커피 두 잔 주세요."], ["There are four of us.", "네 명이에요."]],
    tip: "하나, 둘, 셋, 넷 become 한, 두, 세, 네 before a counter.",
  },
  {
    date: "2027-01-02", topic: "Telling the time", minutes: 15,
    words: [["한 시", "one o'clock"], ["세 시", "three o'clock"], ["열두 시", "twelve o'clock"], ["삼십 분", "thirty minutes"], ["반", "half past"], ["오전", "AM"], ["오후", "PM"], ["지금", "now"], ["몇 시", "what time"]],
    write: [["What time is it now?", "지금 몇 시예요?"], ["It's 3:30.", "세 시 삼십 분이에요."]],
    tip: "Hours use 하나, 둘, 셋. Minutes use 일, 이, 삼.",
  },
  {
    date: "2027-01-03", topic: "Prices and ordering food", minutes: 15,
    words: [["원", "won"], ["천", "thousand"], ["만", "ten thousand"], ["얼마예요?", "how much is it?"], ["메뉴", "menu"], ["물", "water"], ["맥주", "beer"], ["매운 음식", "spicy food"], ["계산", "payment, the bill"]],
    write: [["How much is this?", "이거 얼마예요?"], ["It's 15,000 won.", "만 오천 원이에요."]],
    tip: "Korean counts in ten-thousands, so 50,000 is 오만.",
  },
  {
    date: "2027-01-04", topic: "Ten everyday verbs", minutes: 15,
    words: [["가요", "go"], ["와요", "come"], ["먹어요", "eat"], ["마셔요", "drink"], ["봐요", "see, watch"], ["해요", "do"], ["사요", "buy"], ["만나요", "meet"], ["읽어요", "read"], ["일해요", "work"]],
    write: [["I drink coffee every day.", "커피를 매일 마셔요."], ["I'm meeting a friend tomorrow.", "내일 친구를 만나요."]],
  },
  {
    date: "2027-01-05", topic: "See what stuck", minutes: 15,
    words: [],
    write: [["Today is Tuesday, January 5.", "오늘은 일월 오일 화요일이에요."], ["It's 7:20 PM.", "오후 일곱 시 이십 분이에요."], ["Three beers, please.", "맥주 세 병 주세요."], ["How much is it?", "얼마예요?"], ["What time are you coming?", "몇 시에 와요?"]],
    tip: "Note the two topics that felt shakiest and give them extra time this week.",
  },
]

/** Two-week review of past lessons before tutor classes restart on January 21. */
const REVIEW: PlanDay[] = [
  {
    date: "2027-01-06", topic: "Dates and days", minutes: 45, concepts: ["Calendar"],
    words: [["요일", "day of the week"], ["며칠", "what date"], ["주말", "weekend"], ["평일", "weekday"], ["이번 주", "this week"], ["다음 주", "next week"], ["지난주", "last week"], ["생일", "birthday"]],
    write: [["When is your birthday?", "생일이 언제예요?"], ["My class is on Thursday, January 21.", "수업은 일월 이십일일 목요일이에요."]],
  },
  {
    date: "2027-01-07", topic: "Counting", minutes: 45, concepts: ["Korean counters"],
    words: [["개", "things (counter)"], ["명", "people (counter)"], ["마리", "animals (counter)"], ["잔", "cups, glasses (counter)"], ["병", "bottles (counter)"], ["번", "times (counter)"], ["스무 개", "twenty things"], ["몇 살", "how old"]],
    write: [["I have two dogs.", "개가 두 마리 있어요."], ["I drink three cups of coffee a day.", "하루에 커피를 세 잔 마셔요."]],
    tip: "스물 becomes 스무 before a counter.",
  },
  {
    date: "2027-01-08", topic: "Telling the time", minutes: 45, concepts: ["Telling time"],
    words: [["일어나요", "get up"], ["자요", "sleep"], ["아침", "morning, breakfast"], ["점심", "lunch"], ["저녁", "evening, dinner"], ["밤", "night"], ["시간", "time, hours"], ["분", "minutes"]],
    write: [["I get up at 7.", "일곱 시에 일어나요."], ["What time do you eat lunch?", "몇 시에 점심을 먹어요?"]],
  },
  {
    date: "2027-01-09", topic: "Your routine and how often", minutes: 45, concepts: ["Frequency adverbs"],
    words: [["매일", "every day"], ["자주", "often"], ["가끔", "sometimes"], ["거의 안", "hardly ever"], ["전혀 안", "never, not at all"], ["운동해요", "exercise"], ["요리해요", "cook"], ["쉬어요", "rest"]],
    write: [["I sometimes cook.", "가끔 요리해요."], ["I hardly ever watch TV.", "티비를 거의 안 봐요."]],
  },
  {
    date: "2027-01-10", topic: "Catch-up: numbers, dates and time", minutes: 30, concepts: ["Calendar", "Korean counters", "Telling time"],
    words: [],
    write: [["I work from Monday to Friday.", "월요일부터 금요일까지 일해요."], ["Four people, at 6:30.", "네 명, 여섯 시 삼십 분이에요."], ["I exercise twice a week.", "일주일에 두 번 운동해요."]],
    tip: "No new words today. Record yourself describing a normal day for one minute, and keep the recording.",
  },
  {
    date: "2027-01-11", topic: "Introductions and questions", minutes: 45, concepts: ["Question words"],
    words: [["뭐", "what"], ["무슨", "what kind of (+ noun)"], ["어떤", "which, what sort of"], ["어디", "where"], ["누구", "who"], ["왜", "why"], ["어떻게", "how"], ["회사", "company, office"]],
    write: [["Where is the bathroom?", "화장실이 어디예요?"], ["Who is that person?", "저 사람은 누구예요?"]],
  },
  {
    date: "2027-01-12", topic: "을/를 with everyday verbs", minutes: 45, concepts: ["Object marker"],
    words: [["책", "book"], ["신문", "newspaper"], ["영화", "movie"], ["음악", "music"], ["들어요", "listen"], ["배워요", "learn"], ["선물", "gift"], ["옷", "clothes"]],
    write: [["I'm learning Korean.", "한국어를 배워요."], ["I listen to music at home.", "집에서 음악을 들어요."]],
  },
  {
    date: "2027-01-13", topic: "Places: 에 and 에서", minutes: 45, concepts: ["Location particles"],
    words: [["공항", "airport"], ["지하철역", "subway station"], ["편의점", "convenience store"], ["은행", "bank"], ["병원", "hospital"], ["헬스장", "gym"], ["식당", "restaurant"], ["집", "home"]],
    write: [["I'm going to the airport.", "공항에 가요."], ["I exercise at the gym.", "헬스장에서 운동해요."]],
    tip: "에 is where you are or where you're going. 에서 is where you do something.",
  },
  {
    date: "2027-01-14", topic: "From and until", minutes: 45, concepts: ["Ranges", "까지"],
    words: [["부터", "from (time)"], ["까지", "until, up to"], ["에서", "from (place)"], ["수업", "class"], ["회의", "meeting"], ["낮", "daytime"], ["계속", "continuously"], ["걸려요", "it takes (time)"]],
    write: [["The meeting is from 2 to 4.", "회의는 두 시부터 네 시까지예요."], ["How long does it take from home to the office?", "집에서 회사까지 얼마나 걸려요?"]],
  },
  {
    date: "2027-01-15", topic: "Past tense", minutes: 45, concepts: ["Past tense"],
    words: [["갔어요", "went"], ["먹었어요", "ate"], ["마셨어요", "drank"], ["봤어요", "saw, watched"], ["했어요", "did"], ["만났어요", "met"], ["지난 주말", "last weekend"], ["최근에", "recently"]],
    write: [["What did you do last weekend?", "지난 주말에 뭐 했어요?"], ["I met a friend yesterday.", "어제 친구를 만났어요."]],
  },
  {
    date: "2027-01-16", topic: "Future tense", minutes: 45, concepts: ["Future tense"],
    words: [["갈 거예요", "will go"], ["먹을 거예요", "will eat"], ["볼 거예요", "will see"], ["할 거예요", "will do"], ["만날 거예요", "will meet"], ["여행", "travel, trip"], ["가을", "autumn"], ["한국", "Korea"]],
    write: [["I'm going to go to Korea in October.", "시월에 한국에 갈 거예요."], ["What are you going to do tomorrow?", "내일 뭐 할 거예요?"]],
  },
  {
    date: "2027-01-17", topic: "Catch-up: yesterday, today, tomorrow", minutes: 30, concepts: ["Past tense", "Future tense", "Location particles"],
    words: [],
    write: [["Yesterday I ate at home.", "어제 집에서 먹었어요."], ["Today I'm working at the office.", "오늘은 회사에서 일해요."], ["Tomorrow I'm going to rest.", "내일은 쉴 거예요."]],
    tip: "No new words today. Tell the story of your holiday in five sentences, then do it again without notes.",
  },
  {
    date: "2027-01-18", topic: "What you can do, and do well", minutes: 45, concepts: ["-을/ㄹ 수 있다", "잘 / 잘 못"],
    words: [["할 수 있어요", "can do"], ["못 해요", "can't do"], ["잘해요", "do well"], ["수영", "swimming"], ["노래", "song"], ["운전", "driving"], ["조금", "a little"], ["아직", "not yet, still"]],
    write: [["I can speak a little Korean.", "한국어를 조금 할 수 있어요."], ["I'm not good at singing.", "노래를 잘 못해요."]],
  },
  {
    date: "2027-01-19", topic: "Describing things and the weather", minutes: 45, concepts: ["Descriptive adjectives", "Weather"],
    words: [["비싸요", "expensive"], ["싸요", "cheap"], ["어려워요", "difficult"], ["쉬워요", "easy"], ["바빠요", "busy"], ["예뻐요", "pretty"], ["추워요", "cold (weather)"], ["따뜻해요", "warm"]],
    write: [["Is it cold today?", "오늘 추워요?"], ["Korean is difficult but fun.", "한국어는 어려워요. 그런데 재미있어요."]],
  },
  {
    date: "2027-01-20", topic: "Ready for class", minutes: 45, concepts: ["Question words", "Past tense", "Future tense"],
    words: [["다시", "again"], ["천천히", "slowly"], ["질문", "question"], ["알겠어요", "I understand, got it"], ["모르겠어요", "I don't know"], ["무슨 뜻이에요?", "what does it mean?"]],
    write: [["Please say it again.", "다시 말해 주세요."], ["Please speak slowly.", "천천히 말해 주세요."], ["I reviewed for two weeks.", "이 주 동안 복습했어요."]],
    tip: "Record the same one-minute talk as on January 10 and compare the two before class tomorrow.",
  },
]

export const DAILY_PLAN: PlanDay[] = [...WARM_UP, ...REVIEW]

export function getPlanDay(date: string): { today?: PlanDay; previous?: PlanDay } {
  const i = DAILY_PLAN.findIndex((d) => d.date === date)
  if (i < 0) return {}
  return { today: DAILY_PLAN[i], previous: DAILY_PLAN[i - 1] }
}
