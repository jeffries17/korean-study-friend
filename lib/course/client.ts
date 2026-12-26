import type { LogKind, PracticeRow, StudyLogRow } from "./types"

export interface CourseState {
  practice: PracticeRow[]
  studyLog: StudyLogRow[]
}

async function request<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(
    url,
    body === undefined
      ? undefined
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
  )
  if (!res.ok) throw new Error(`Request to ${url} failed (${res.status})`)
  return res.json()
}

export const getCourse = () => request<CourseState>("/api/course")

/** Add a session's words and grammar to the deck. Safe to repeat. */
export const startSession = (unit: number, session: number) =>
  request<{ practice: PracticeRow[] }>("/api/course/session", { unit, session, action: "start" })

export const finishSession = (unit: number, session: number, date: string) =>
  request<{ ok: true }>("/api/course/session", { unit, session, date, action: "finish" })

export const answerPractice = (wordId: string, correct: boolean) =>
  request<{ row: PracticeRow | null }>("/api/course/practice", { wordId, correct })

export const setStudyLog = (date: string, kind: LogKind, count: number) =>
  request<{ ok: true }>("/api/course/log", { date, kind, count })
