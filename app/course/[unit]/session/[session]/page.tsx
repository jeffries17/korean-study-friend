import { notFound } from "next/navigation"
import { SessionView } from "@/components/course/SessionView"
import { getUnit } from "@/lib/course/units"

export default async function SessionPage({ params }: { params: Promise<{ unit: string; session: string }> }) {
  const { unit: unitNumber, session } = await params
  const unit = getUnit(Number(unitNumber))
  const number = Number(session)
  if (!unit?.content?.sessions[number - 1]) notFound()
  return <SessionView unit={unit} number={number} />
}
