import { neon } from "@neondatabase/serverless"
import type { LogKind, PracticeRow, StudyLogRow, Unit } from "./types"
import { answerWord, plainText } from "./practice"

function sql() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set")
  return neon(process.env.DATABASE_URL)
}

export async function dbGetPractice(userId: string): Promise<PracticeRow[]> {
  const rows = await sql()`SELECT * FROM word_practice WHERE user_id = ${userId}`
  return rows.map(rowToPractice)
}

export async function dbGetStudyLog(userId: string): Promise<StudyLogRow[]> {
  const rows = await sql()`SELECT date, kind, count FROM study_log WHERE user_id = ${userId}`
  return rows.map((r) => ({ date: r.date, kind: r.kind, count: r.count }))
}

/**
 * Add a unit's words and grammar to the learner's deck. Words and concepts
 * already there keep their review history; running it twice changes nothing.
 */
export async function dbStartUnit(unit: Unit, userId: string): Promise<{ added: number; kept: number }> {
  if (!unit.content) return { added: 0, kept: 0 }
  const db = sql()
  const now = Date.now()
  const { words, grammar } = unit.content
  const sessionId = `${userId}:unit-${unit.number}`

  const owned = await db`SELECT korean FROM cards WHERE user_id = ${userId}`
  const ownedWords = new Set(owned.map((r) => r.korean as string))
  const newWords = words.filter((w) => !ownedWords.has(w.korean))
  const cardId = (id: string) => `${userId}:${id}`

  await db.transaction([
    db`INSERT INTO sessions (id, name, created_at, card_ids, image_preview, user_id)
       VALUES (${sessionId}, ${`Unit ${unit.number}: ${unit.title}`}, ${now}, ${newWords.map((w) => cardId(w.id))}, NULL, ${userId})
       ON CONFLICT (id) DO NOTHING`,
    ...newWords.map(
      (w) => db`INSERT INTO cards (id, korean, english, example, session_id, created_at,
          srs_interval, srs_repetitions, srs_ease_factor, srs_due_date, srs_last_review, user_id)
        VALUES (${cardId(w.id)}, ${w.korean}, ${w.english}, ${plainText(w.frames[0])}, ${sessionId}, ${now},
          0, 0, 2.5, ${now}, 0, ${userId})
        ON CONFLICT (id) DO NOTHING`
    ),
    ...grammar.map(
      (g) => db`INSERT INTO concepts (id, title, explanation, pattern, source_label, drills, created_at,
          srs_interval, srs_repetitions, srs_ease_factor, srs_due_date, srs_last_review, user_id)
        VALUES (${cardId(g.id)}, ${g.title}, ${g.explanation}, ${g.pattern}, ${`Unit ${unit.number}`},
          ${JSON.stringify(g.drills)}, ${now}, 0, 0, 2.5, ${now}, 0, ${userId})
        ON CONFLICT (id) DO NOTHING`
    ),
    ...words.map(
      (w) => db`INSERT INTO word_practice (user_id, word_id, stage, due_date, first_practiced)
        VALUES (${userId}, ${w.id}, 0, ${now}, 0)
        ON CONFLICT (user_id, word_id) DO NOTHING`
    ),
  ])

  return { added: newWords.length, kept: words.length - newWords.length }
}

/** Record an answer. Returns null if the word isn't started or isn't due yet. */
export async function dbAnswerWord(wordId: string, correct: boolean, userId: string): Promise<PracticeRow | null> {
  const db = sql()
  const now = Date.now()
  const rows = await db`SELECT * FROM word_practice WHERE user_id = ${userId} AND word_id = ${wordId}`
  if (rows.length === 0) return null
  const current = rowToPractice(rows[0])
  if (current.dueDate > now) return null

  const next = answerWord(current, correct, now)
  await db`UPDATE word_practice
    SET stage = ${next.stage}, due_date = ${next.dueDate}, first_practiced = ${next.firstPracticed}
    WHERE user_id = ${userId} AND word_id = ${wordId} AND stage = ${current.stage}`
  return next
}

/** Set how many times something was done on a day. */
export async function dbSetStudyLog(date: string, kind: LogKind, count: number, userId: string): Promise<void> {
  await sql()`INSERT INTO study_log (user_id, date, kind, count) VALUES (${userId}, ${date}, ${kind}, ${count})
    ON CONFLICT (user_id, date, kind) DO UPDATE SET count = EXCLUDED.count`
}

function rowToPractice(row: Record<string, unknown>): PracticeRow {
  return {
    wordId: row.word_id as string,
    stage: Number(row.stage),
    dueDate: Number(row.due_date),
    firstPracticed: Number(row.first_practiced),
  }
}
