import { notFound } from "next/navigation"
import { UnitView } from "@/components/course/UnitView"
import { getUnit } from "@/lib/course/units"

export default async function UnitPage({ params }: { params: Promise<{ unit: string }> }) {
  const { unit: number } = await params
  const unit = getUnit(Number(number))
  if (!unit) notFound()
  return <UnitView unit={unit} />
}
