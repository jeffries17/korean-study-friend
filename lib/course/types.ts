import type { ConceptDrill } from "../types"

/** One sentence using a word. The word itself is marked with braces: "제 {이름}은 …" */
export interface Frame {
  ko: string
  en: string
  grammar: string
}

export interface CourseWord {
  id: string // stable, e.g. "u01-name"; practice history hangs off it
  korean: string
  english: string
  kind: "person" | "thing" | "place" | "verb" | "other"
  /** Four grammar setups, practiced in this order over about two weeks */
  frames: [Frame, Frame, Frame, Frame]
}

export interface GrammarPoint {
  id: string
  title: string
  explanation: string
  pattern: string
  drills: ConceptDrill[]
}

export interface DialogueLine {
  speaker: string
  ko: string
  en: string
}

export interface Song {
  title: string
  artist: string
  pattern: string
}

/** Everything needed to study a unit. Only written units have this. */
export interface UnitContent {
  goal: string
  words: CourseWord[]
  grammar: GrammarPoint[]
  dialogue: { scene: string; lines: DialogueLine[] }
  speaking: string[]
}

export interface Unit {
  number: number
  stage: 1 | 2 | 3
  title: string
  grammar: string[]
  start: string // YYYY-MM-DD
  end: string // YYYY-MM-DD, inclusive
  song?: Song
  /** Korean text of cards from the personal deck that belong to this theme */
  deck?: string[]
  content?: UnitContent
}

/** Progress of one word through its four sentences. */
export interface PracticeRow {
  wordId: string
  stage: number // 0–4: how many sentences have been answered correctly
  dueDate: number
  firstPracticed: number // 0 until the first attempt
}

export type LogKind = "class" | "writing" | "song"

export interface StudyLogRow {
  date: string // YYYY-MM-DD
  kind: LogKind
  count: number
}
