import type { CourseWord, Frame, PracticeRow, Session, StudyLogRow } from "./types"
import { DAY_MS } from "../srs"

/** Sentences per word. Finishing the last one completes the word. */
export const FRAMES_PER_WORD = 4

/** Days to wait after answering sentence 1, 2 and 3, so a word spans two weeks. */
const GAPS_IN_DAYS = [1, 4, 9]

/** New words introduced per day, across all started units */
export const NEW_WORDS_PER_DAY = 10

/** Count a day as 16 hours, so studying a little earlier tomorrow still works */
export const DAY_SLACK_MS = 8 * 3_600_000

/** Most older sentences recalled at the start of a session */
export const WARM_UP_SIZE = 10

export type PracticeMode = "gap" | "build" | "listen" | "speak"

/** Recognize it, build it, understand it by ear, then say it: a different skill each time. */
export const MODES: PracticeMode[] = ["gap", "build", "listen", "speak"]

export function answerWord(row: PracticeRow, correct: boolean, now = Date.now()): PracticeRow {
  const firstPracticed = row.firstPracticed || now
  if (!correct) return { ...row, firstPracticed, dueDate: now }
  const gap = GAPS_IN_DAYS[row.stage]
  return {
    ...row,
    firstPracticed,
    stage: Math.min(FRAMES_PER_WORD, row.stage + 1),
    dueDate: gap ? now + gap * DAY_MS - DAY_SLACK_MS : now,
  }
}

export function isDone(row: PracticeRow): boolean {
  return row.stage >= FRAMES_PER_WORD
}

/** Words already under way first, then new ones up to the daily limit. */
export function buildPracticeQueue(rows: PracticeRow[], now = Date.now()): PracticeRow[] {
  const startOfDay = new Date(now).setHours(0, 0, 0, 0)
  const open = rows.filter((r) => !isDone(r) && r.dueDate <= now)
  const newToday = rows.filter((r) => r.firstPracticed >= startOfDay).length
  const underWay = open.filter((r) => r.firstPracticed > 0).sort((a, b) => a.dueDate - b.dueDate)
  const fresh = open
    .filter((r) => r.firstPracticed === 0)
    .slice(0, Math.max(0, NEW_WORDS_PER_DAY - newToday))
  return [...underWay, ...fresh]
}

/** Sentences due from earlier sessions, to recall before anything new. */
export function warmUp(rows: PracticeRow[], session: Session, now = Date.now()): PracticeRow[] {
  return buildPracticeQueue(rows, now)
    .filter((r) => r.firstPracticed > 0 && !session.words.includes(r.wordId))
    .slice(0, WARM_UP_SIZE)
}

/** How many of a unit's sessions are finished, and whether one was finished today. */
export function unitProgress(unit: number, log: StudyLogRow[], date: string): { finished: number; today: boolean } {
  const rows = log.filter((r) => r.kind === `unit-${unit}`)
  return { finished: Math.max(0, ...rows.map((r) => r.count)), today: rows.some((r) => r.date === date) }
}

/** Split a marked sentence into the text around the word and the word itself. */
export function splitFrame(frame: Frame): { before: string; target: string; after: string } {
  const [, before, target, after] = frame.ko.match(/^(.*?)\{(.+?)\}(.*)$/) ?? ["", frame.ko, "", ""]
  return { before, target, after }
}

export function plainText(frame: Frame): string {
  return frame.ko.replace(/[{}]/g, "")
}

/**
 * Three wrong choices for a gap. Verbs are offered in the same sentence
 * position so the form matches and only the meaning differs.
 */
export function gapChoices(word: CourseWord, frameIndex: number, similar: CourseWord[]): string[] {
  const target = splitFrame(word.frames[frameIndex]).target
  const wrong = similar
    .filter((w) => w.kind === word.kind || word.kind === "other")
    .map((w) => {
      const sameGrammar = w.frames.find((f) => f.grammar === word.frames[frameIndex].grammar)
      return splitFrame(sameGrammar ?? w.frames[frameIndex]).target
    })
    .filter((t, i, all) => t !== target && all.indexOf(t) === i)
  return shuffle(wrong).slice(0, 3)
}

export function shuffle<T>(items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
