import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { dbAnswerWord } from "@/lib/course/db"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { wordId, correct } = await req.json()
  if (typeof wordId !== "string" || typeof correct !== "boolean") {
    return NextResponse.json({ error: "wordId and correct are required" }, { status: 400 })
  }
  return NextResponse.json({ row: await dbAnswerWord(wordId, correct, session.user.email) })
}
