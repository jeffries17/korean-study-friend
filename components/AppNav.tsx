"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Layers, Map, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/course", label: "Today", icon: Sun, owns: (p: string) => p === "/course" },
  { href: "/course/units", label: "Units", icon: Map, owns: (p: string) => p.startsWith("/course/") },
  { href: "/dashboard", label: "Deck", icon: Layers, owns: (p: string) => !p.startsWith("/course") },
]

/** Study screens show nothing but the task. */
const isStudying = (path: string) => /\/(session|practice|review)(\/|$)/.test(path)

/** Top bar on a computer; on a phone the links move to a bar at the bottom. */
export function AppHeader({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  if (isStudying(path)) return null
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border/40 px-4 py-2">
      <nav aria-label="Main" className="hidden gap-5 sm:flex">
        {LINKS.map(({ href, label, owns }) => (
          <Link
            key={href}
            href={href}
            aria-current={owns(path) ? "page" : undefined}
            className={cn(
              "py-1 text-sm hover:text-foreground",
              owns(path) ? "font-medium text-foreground" : "text-muted-foreground"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto">{children}</div>
    </header>
  )
}

export function BottomNav() {
  const path = usePathname()
  if (isStudying(path)) return null
  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 grid grid-cols-3 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {LINKS.map(({ href, label, icon: Icon, owns }) => (
        <Link
          key={href}
          href={href}
          aria-current={owns(path) ? "page" : undefined}
          className={cn(
            "flex flex-col items-center gap-1 py-2.5 text-xs",
            owns(path) ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <Icon className="h-5 w-5" />
          {label}
        </Link>
      ))}
    </nav>
  )
}
