import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { dbSetStudyLog } from "@/lib/course/db"
import type { LogKind } from "@/lib/course/types"

const KINDS: LogKind[] = ["class", "writing", "song"]

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { date, kind, count } = await req.json()
  const valid =
    /^\d{4}-\d{2}-\d{2}$/.test(date) && KINDS.includes(kind) && Number.isInteger(count) && count >= 0 && count <= 5
  if (!valid) return NextResponse.json({ error: "Invalid log entry" }, { status: 400 })
  await dbSetStudyLog(date, kind, count, session.user.email)
  return NextResponse.json({ ok: true })
}
