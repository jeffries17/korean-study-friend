"use client"

import { useMemo, useState } from "react"
import { ActionBar, StudyScreen } from "@/components/course/ActionBar"
import { PronounceButton } from "@/components/PronounceButton"
import { Button } from "@/components/ui/button"
import { shuffle } from "@/lib/course/practice"
import type { Line } from "@/lib/course/types"
import { speak } from "@/lib/tts"
import { cn } from "@/lib/utils"

interface Props {
  line: Line
  extras: string[] // tiles that don't belong
  note?: string // shown with the answer
  saving: boolean
  onAnswer: (correct: boolean) => void
}

const strip = (text: string) => text.replace(/[.,?!]/g, "")

/** Put a sentence together from tiles, so writing Korean works without a Korean keyboard. */
export function SentenceBuilder({ line, extras, note, saving, onAnswer }: Props) {
  const answer = useMemo(() => strip(line.ko).split(" "), [line.ko])
  const tiles = useMemo(
    () => shuffle([...answer, ...extras.map(strip).filter((t) => !answer.includes(t)).slice(0, 2)]),
    [answer, extras]
  )
  const [placed, setPlaced] = useState<number[]>([]) // indexes into tiles
  const [checked, setChecked] = useState(false)

  const built = placed.map((i) => tiles[i])
  const exact = built.join(" ") === answer.join(" ")
  // Korean word order is flexible as long as the verb comes last, so let the learner judge.
  const reordered =
    !exact && built.at(-1) === answer.at(-1) && [...built].sort().join() === [...answer].sort().join()

  return (
    <StudyScreen>
      <div className="space-y-3 text-center">
        <p className="text-sm text-muted-foreground">Build the sentence</p>
        <p className="text-xl font-medium leading-relaxed">{line.en}</p>
      </div>

      <div
        lang="ko"
        aria-label="Your sentence"
        className={cn(
          "flex min-h-20 flex-wrap content-start items-start gap-2 border-b-2 pb-3",
          !checked && "border-border",
          checked && (exact ? "border-green-500/60" : reordered ? "border-amber-500/60" : "border-red-500/60")
        )}
      >
        {placed.map((i) => (
          <Tile key={i} placed disabled={checked} onClick={() => setPlaced((now) => now.filter((p) => p !== i))}>
            {tiles[i]}
          </Tile>
        ))}
      </div>

      {checked ? (
        <div className="space-y-1" role="status">
          <p className="text-sm text-muted-foreground">
            {exact ? "That's it." : reordered ? "Yours can work too. This is the usual order:" : "The sentence is:"}
          </p>
          <div className="flex items-start gap-2">
            <p lang="ko" className="min-w-0 flex-1 text-xl font-semibold leading-relaxed">{line.ko}</p>
            <PronounceButton text={line.ko} />
          </div>
          {note && <p className="text-sm text-muted-foreground">{note}</p>}
        </div>
      ) : (
        <div lang="ko" className="flex flex-wrap justify-center gap-2">
          {tiles.map((tile, i) => (
            <Tile key={i} disabled={placed.includes(i)} onClick={() => setPlaced((now) => [...now, i])}>
              {tile}
            </Tile>
          ))}
        </div>
      )}

      <ActionBar>
        {!checked ? (
          <Button
            disabled={placed.length === 0}
            onClick={() => {
              setChecked(true)
              speak(line.ko)
            }}
          >
            Check
          </Button>
        ) : (
          <Button disabled={saving} onClick={() => onAnswer(exact || reordered)}>
            {exact || reordered ? "Continue" : "Continue, and see it again later"}
          </Button>
        )}
      </ActionBar>
    </StudyScreen>
  )
}

function Tile({
  children,
  placed,
  disabled,
  onClick,
}: {
  children: string
  placed?: boolean
  disabled: boolean
  onClick: () => void
}) {
  return (
    <Button
      variant="outline"
      disabled={disabled}
      onClick={onClick}
      className={cn("h-12 px-4 text-lg", placed ? "disabled:opacity-100" : "disabled:opacity-40")}
    >
      {children}
    </Button>
  )
}
