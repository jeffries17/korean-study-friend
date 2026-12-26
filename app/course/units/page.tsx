import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { STAGES, UNITS } from "@/lib/course/units"

export default function UnitsPage() {
  return (
    <main className="container mx-auto max-w-2xl flex-1 space-y-8 px-4 py-8">
      <header className="space-y-4">
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/course" />} className="-ml-2">
          <ArrowLeft className="h-4 w-4" />
          Course
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">The whole course</h1>
      </header>
      {([1, 2, 3] as const).map((stage) => (
        <section key={stage} className="space-y-3">
          <h2 className="font-semibold">
            Stage {stage}: {STAGES[stage]}
          </h2>
          <ul className="divide-y divide-border/60 rounded-xl border border-border">
            {UNITS.filter((u) => u.stage === stage).map((unit) => (
              <li key={unit.number}>
                <Link
                  href={`/course/${unit.number}`}
                  className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-muted/50"
                >
                  <span className="w-6 text-right text-sm tabular-nums text-muted-foreground">{unit.number}</span>
                  <span className="min-w-0 flex-1 text-sm font-medium">{unit.title}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatDate(unit.start)}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
}
