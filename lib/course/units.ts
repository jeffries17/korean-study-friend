import type { CourseWord, Unit } from "./types"
import { unit01 } from "./unit-01"

export const STAGES = {
  1: "Finish the basics",
  2: "Everyday conversation (A2)",
  3: "Into B1",
} as const

/**
 * The course. Units without `content` are outlined but not written yet.
 * `deck` sorts existing personal cards into themes by their exact Korean text;
 * cards that match nothing stay in the general deck and keep being reviewed.
 */
export const UNITS: Unit[] = [
  {
    number: 1, stage: 1, title: "Introductions and people", start: "2027-01-21", end: "2027-01-27",
    grammar: ["이에요/예요", "은/는", "이/가", "도"],
    song: { title: "나는 나비", artist: "YB", pattern: "나는: the topic marker 는" },
    deck: ["영어 학원", "중국어", "회사", "한국어", "프랑스어", "스페인어", "동생", "반갑습니다", "여러분", "남자", "여자", "그들", "그", "그녀", "미국", "누구", "이름이 뭐예요?", "뭐예요?", "멋 살이에요", "전화 번호", "여자친구"],
    content: unit01,
  },
  {
    number: 2, stage: 1, title: "Home and places in town", start: "2027-01-28", end: "2027-02-03",
    grammar: ["있어요/없어요", "에", "위/안/옆"],
    song: { title: "여수 밤바다", artist: "Busker Busker", pattern: "A place name plus a noun" },
    deck: ["식당", "안방", "다른 방", "침대", "중학교", "고등학교", "공원", "도서관", "서점", "백화점", "영화관", "여기", "거기", "지하", "어디", "교회", "아파트", "호텔", "우체국", "경찰서", "은행", "식료품점", "가구", "헬스장", "거실", "주방", "꽃집", "에서"],
  },
  {
    number: 3, stage: 1, title: "Food and buying things", start: "2027-02-04", end: "2027-02-10",
    grammar: ["을/를", "하고", "counters", "주세요"],
    song: { title: "소주 한 잔", artist: "Im Chang-jung", pattern: "한 잔: the counter 잔" },
    deck: ["수박", "과일 가게", "와인을 마시다", "막걸리를 마시다", "아침 뭘 먹었어요?", "뭘 먹다", "맥주", "빵집", "점심 먹다", "저녁 먹다", "아침 먹다", "식당에 가다", "달러", "과자", "사다", "슈퍼마켓", "음료수", "우유", "맥너깟", "감자튀김", "회", "아이스크림", "바나나 우유", "피시앤칠스", "도시락", "맥도날드", "샌드위치", "편의점", "햄버거", "딸기 라떼", "삼각김밥", "감자", "생필품", "메시드 포테이토", "무엇"],
  },
  {
    number: 4, stage: 1, title: "Daily routine and calendar", start: "2027-02-11", end: "2027-02-17",
    grammar: ["time + 에", "에서", "부터/까지"],
    song: { title: "오늘부터 우리는", artist: "GFRIEND", pattern: "부터 and 는" },
    deck: ["생일이", "일하다", "공부하다", "육", "주말", "일", "언제", "오늘이 며칠이에요?", "십이", "십", "이", "구", "오", "오늘", "삼", "사", "오전", "십일", "월", "오후", "칠", "오후에", "팔", "며칠", "지금", "내일", "일찍", "한 번", "가끔", "거의 안", "전혀 안", "까지", "부터", "요즘", "평일에", "신문", "독립기념일", "계속", "시작하다"],
  },
  {
    number: 5, stage: 1, title: "Weekends and invitations", start: "2027-02-18", end: "2027-03-03",
    grammar: ["-았/었어요", "-고 싶다", "-(으)ㄹ까요?", "-(으)러 가다"],
    song: { title: "보고 싶다", artist: "Kim Bum-soo", pattern: "-고 싶다" },
    deck: ["운동했어요", "전화했어요", "운동(을) 안 했어요", "게임했어요", "먹었어요", "공부했어요", "최근에", "맛있었어요", "머시써써요", "고 싶어요", "쉬고", "놀아요", "보다", "채널을 보다", "선물", "선물을 주다", "크리스마스"],
  },
  {
    number: 6, stage: 1, title: "Weather, seasons and family", start: "2027-03-04", end: "2027-03-17",
    grammar: ["-(으)ㄹ 거예요", "-고", "-아/어서", "-(으)시-"],
    song: { title: "비도 오고 그래서", artist: "Heize", pattern: "도 and -고" },
    deck: ["사계절", "벚꽃", "단풍", "눈사람", "맑아요", "쌀쌀하다", "눈이 와요", "비가 와요", "오늘 날씨가 어때요?", "더워요", "흠려요", "추위요", "흐려요", "따뜻하다", "어떤 계절을 제일 좋아하세요?", "겨울은 춥다", "겨울", "가을은 시원해요", "봄은 따뜻해요", "봄", "춥다", "여름"],
  },
  {
    number: 7, stage: 2, title: "Transport and directions", start: "2027-03-18", end: "2027-03-31",
    grammar: ["-(으)로", "-(으)세요"],
    deck: ["오다", "기차", "버스", "지하철", "지하철역", "버스 정류장", "비행기", "자전거", "공항", "올라가다"],
  },
  {
    number: 8, stage: 2, title: "Restaurants and ordering", start: "2027-04-01", end: "2027-04-14",
    grammar: ["-아/어 주세요", "-(으)ㄹ게요", "adjective + noun"],
    deck: ["매운 음식", "맛없어요"],
  },
  {
    number: 9, stage: 2, title: "Shopping and clothes", start: "2027-04-15", end: "2027-04-28",
    grammar: ["보다 더", "제일", "-아/어 보다"],
    song: { title: "내가 제일 잘 나가", artist: "2NE1", pattern: "제일 and 잘" },
    deck: ["입어요", "크다", "예쁘다", "작다", "좋다", "좋아합니다", "편해요", "불편해요", "구두", "조용해요", "비싸요", "재미있어요", "어려워요", "깨끗해요", "커요", "쉬워요", "예뻐요", "빨라요", "바빠요", "빠르다", "느려요", "제일", "모양", "멋있다", "살이 나다", "미용"],
  },
  {
    number: 10, stage: 2, title: "Phone calls and appointments", start: "2027-04-29", end: "2027-05-12",
    grammar: ["-(으)ㄹ 수 있다", "-(으)면", "-지 마세요"],
    song: { title: "한 페이지가 될 수 있게", artist: "DAY6", pattern: "-(으)ㄹ 수 있다" },
    deck: ["못하다", "못해요", "되다"],
  },
  {
    number: 11, stage: 2, title: "Health and the pharmacy", start: "2027-05-13", end: "2027-05-26",
    grammar: ["-아/어야 하다", "-(으)면 안 되다"],
    deck: ["병원", "성형수술"],
  },
  {
    number: 12, stage: 2, title: "Hobbies and skills", start: "2027-05-27", end: "2027-06-09",
    grammar: ["-는 것", "-(으)ㄹ 때", "-(으)ㄹ 줄 알다"],
    deck: ["운동하다", "미술", "수학", "잘해요", "노래를 잘하다", "만들어요", "만들어요?", "요리를 하다", "무슨 노래", "축구", "수영", "노래", "달려요", "야구", "연습", "농구", "배워요", "잘못 만들어요", "타투하다", "타투", "잡다"],
  },
  {
    number: 13, stage: 2, title: "Travel experiences", start: "2027-06-10", end: "2027-06-23",
    grammar: ["verb + noun forms", "-(으)ㄴ 적이 있다"],
    deck: ["예펠탑", "동상", "빅벤"],
  },
  {
    number: 14, stage: 2, title: "Home life and plans", start: "2027-06-24", end: "2027-07-07",
    grammar: ["-고 있다", "-(으)니까", "-지만", "-(으)려고 하다"],
    deck: ["고양이", "오리", "근데", "왜", "어떻게"],
  },
  {
    number: 15, stage: 3, title: "Friends and feelings", start: "2027-07-08", end: "2027-07-21",
    grammar: ["casual speech", "-아/어지다", "-겠-"],
    song: { title: "첫눈처럼 너에게 가겠다", artist: "Ailee", pattern: "-겠-" },
  },
  {
    number: 16, stage: 3, title: "Telling a story", start: "2027-07-22", end: "2027-08-04",
    grammar: ["-기 전에", "-(으)ㄴ 후에", "-(으)면서", "-다가"],
  },
  {
    number: 17, stage: 3, title: "Lab visits and solving problems", start: "2027-08-05", end: "2027-08-18",
    grammar: ["-(으)ㄴ/는데", "-(으)ㄹ 것 같다"],
  },
  {
    number: 18, stage: 3, title: "Passing on what someone said", start: "2027-08-19", end: "2027-09-01",
    grammar: ["-다고 하다", "-냐고 하다", "-자고 하다", "-(으)라고 하다"],
    song: { title: "좋다고 말해", artist: "BOL4", pattern: "-다고" },
  },
  {
    number: 19, stage: 3, title: "Meetings and opinions", start: "2027-09-02", end: "2027-09-15",
    grammar: ["-기 때문에", "-(으)ㄴ/는 편이다", "에 대해서"],
    song: { title: "사랑하기 때문에", artist: "Yoo Jae-ha", pattern: "-기 때문에" },
  },
  {
    number: 20, stage: 3, title: "News and everyday life", start: "2027-09-16", end: "2027-09-29",
    grammar: ["plain written style", "common passives"],
    song: { title: "행복했던 날들이었다", artist: "DAY6", pattern: "Plain past style" },
  },
]

/** The unit scheduled for a date. Before the course begins this is unit 1. */
export function unitForDate(date: string): Unit {
  return UNITS.find((u) => date <= u.end) ?? UNITS[UNITS.length - 1]
}

export function getUnit(number: number): Unit | undefined {
  return UNITS.find((u) => u.number === number)
}

const WORDS = new Map<string, CourseWord>(
  UNITS.flatMap((u) => u.content?.words ?? []).map((w) => [w.id, w])
)

export function getWord(id: string): CourseWord | undefined {
  return WORDS.get(id)
}

/** Words of the same kind first, so gap choices stay plausible. */
export function wordsLike(word: CourseWord): CourseWord[] {
  const unit = UNITS.find((u) => u.content?.words.some((w) => w.id === word.id))
  const others = (unit?.content?.words ?? []).filter((w) => w.id !== word.id)
  return [...others.filter((w) => w.kind === word.kind), ...others.filter((w) => w.kind !== word.kind)]
}
