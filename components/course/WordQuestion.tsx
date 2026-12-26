"use client"

import { useEffect, useMemo, useState } from "react"
import { Volume2 } from "lucide-react"
import { ActionBar, StudyScreen } from "@/components/course/ActionBar"
import { Choices } from "@/components/course/Choices"
import { SentenceBuilder } from "@/components/course/SentenceBuilder"
import { Button } from "@/components/ui/button"
import { FRAMES_PER_WORD, gapChoices, MODES, plainText, shuffle, splitFrame } from "@/lib/course/practice"
import type { CourseWord } from "@/lib/course/types"
import { wordsLike } from "@/lib/course/units"
import { speak } from "@/lib/tts"

const INSTRUCTIONS = {
  gap: "Choose the missing word",
  listen: "Listen and work out the meaning",
  speak: "Say this in Korean",
}

interface Props {
  word: CourseWord
  stage: number // which of the word's four sentences to ask
  saving: boolean
  onAnswer: (correct: boolean) => void
}

/** One sentence to complete, build, understand or say. Mount with a new key per attempt. */
export function WordQuestion({ word, stage, saving, onAnswer }: Props) {
  const index = Math.min(stage, FRAMES_PER_WORD - 1)
  const frame = word.frames[index]
  const mode = MODES[index]
  const { before, target, after } = splitFrame(frame)
  const sentence = plainText(frame)
  const [picked, setPicked] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  const choices = useMemo(
    () => (mode === "gap" ? shuffle([target, ...gapChoices(word, index, wordsLike(word))]) : []),
    [mode, target, word, index]
  )
  const line = useMemo(() => ({ ko: sentence, en: frame.en }), [sentence, frame.en])
  const extras = useMemo(
    () => wordsLike(word).slice(0, 4).map((w) => splitFrame(w.frames[index]).target),
    [word, index]
  )

  useEffect(() => {
    if (mode === "listen") speak(sentence)
  }, [mode, sentence])

  if (mode === "build") {
    return (
      <SentenceBuilder
        line={line}
        extras={extras}
        note={`${word.korean}: ${word.english} · ${frame.grammar}`}
        saving={saving}
        onAnswer={onAnswer}
      />
    )
  }

  const play = () => speak(sentence)

  return (
    <StudyScreen>
      <div className="space-y-6 text-center">
        <p className="text-sm text-muted-foreground">{INSTRUCTIONS[mode]}</p>

        {mode === "listen" && !revealed ? (
          <Button variant="outline" onClick={play} className="h-20 w-20 rounded-full" aria-label="Play the sentence">
            <Volume2 className="size-7" />
          </Button>
        ) : (
          <div className="space-y-3">
            {(mode === "gap" || revealed) && (
              <p lang="ko" className="text-2xl font-semibold leading-relaxed">
                {before}
                <span className="text-primary underline underline-offset-8">
                  {revealed ? target : "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0"}
                </span>
                {after}
              </p>
            )}
            <p className={mode === "speak" && !revealed ? "text-xl font-medium" : "text-muted-foreground"}>{frame.en}</p>
          </div>
        )}

        {revealed && (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>
              <span lang="ko">{word.korean}</span>: {word.english} · {frame.grammar}
            </span>
            <Button variant="ghost" size="icon" onClick={play} aria-label="Play the sentence">
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {mode === "gap" ? (
        <Choices
          choices={choices}
          answer={target}
          picked={picked}
          saving={saving}
          onPick={(choice) => {
            setPicked(choice)
            setRevealed(true)
            play()
          }}
          onAnswer={onAnswer}
        />
      ) : (
        <ActionBar>
          {!revealed ? (
            <Button
              onClick={() => {
                setRevealed(true)
                if (mode === "speak") play()
              }}
            >
              Show answer
            </Button>
          ) : (
            <>
              <Button variant="outline" disabled={saving} onClick={() => onAnswer(false)}>
                Not yet
              </Button>
              <Button disabled={saving} onClick={() => onAnswer(true)}>
                Got it
              </Button>
            </>
          )}
        </ActionBar>
      )}
    </StudyScreen>
  )
}
