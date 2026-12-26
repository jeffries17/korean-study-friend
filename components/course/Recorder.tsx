"use client"

import { useEffect, useRef, useState } from "react"
import { Mic, Play, Square } from "lucide-react"
import { Button } from "@/components/ui/button"

/** Record yourself and listen back. The recording never leaves the device. */
export function Recorder() {
  const recorder = useRef<MediaRecorder | null>(null)
  const [state, setState] = useState<"idle" | "recording">("idle")
  const [url, setUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => () => recorder.current?.stream.getTracks().forEach((t) => t.stop()), [])
  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url)
  }, [url])

  const start = async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const rec = new MediaRecorder(stream)
      rec.ondataavailable = (e) => chunks.push(e.data)
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
        setState("idle")
      }
      recorder.current = rec
      rec.start()
      setState("recording")
    } catch {
      setError("The microphone isn't available. Allow it in your browser, or just say it aloud.")
    }
  }

  return (
    <div className="space-y-2 text-center">
      <div className="flex justify-center gap-2">
        {state === "recording" ? (
          <Button variant="outline" className="h-11 px-4" onClick={() => recorder.current?.stop()}>
            <Square className="h-4 w-4 fill-red-400 text-red-400" />
            Stop
          </Button>
        ) : (
          <Button variant="outline" className="h-11 px-4" onClick={start}>
            <Mic className="h-4 w-4" />
            {url ? "Record again" : "Record yourself"}
          </Button>
        )}
        {url && state === "idle" && (
          <Button variant="outline" className="h-11 px-4" onClick={() => new Audio(url).play()}>
            <Play className="h-4 w-4" />
            Hear yours
          </Button>
        )}
      </div>
      {error && <p role="alert" className="text-sm text-muted-foreground">{error}</p>}
    </div>
  )
}
