/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from "react"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import { useTranscriptMutation } from "@/api/ai"

interface VoiceInputProps {
  onTranscript: (text: string) => void
  disabled?: boolean
}

export const VoiceInput = ({ onTranscript, disabled }: VoiceInputProps) => {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const recognitionRef = useRef<any>(null)

  // Fallback MediaRecorder refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)

  const transcriptMutation = useTranscriptMutation()

  const hasNativeSpeech = !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  // const hasNativeSpeech = false

  useEffect(() => {
    // Check for native browser support
    if (hasNativeSpeech) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = "en-US"

      recognition.onresult = (event: any) => {
        let finalTranscript = ""
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          setTranscript((prev) => prev + " " + finalTranscript)
        }
      }

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error)
        setIsRecording(false)
      }

      recognition.onend = () => {
        setIsRecording(false)
      }

      recognitionRef.current = recognition
    }
  }, [hasNativeSpeech])

  console.log(hasNativeSpeech)

  const startRecording = async () => {
    setTranscript("")

    if (hasNativeSpeech && recognitionRef.current) {
      recognitionRef.current.start()
      setIsRecording(true)
    } else {
      // Fallback: Record Audio Blob to send to Backend
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        })
        streamRef.current = stream
        const mediaRecorder = new MediaRecorder(stream)
        mediaRecorderRef.current = mediaRecorder
        audioChunksRef.current = []

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data)
          }
        }

        mediaRecorder.start()
        setIsRecording(true)
      } catch (err) {
        toast.error("Microphone access denied or unavailable.")
        console.error(err)
      }
    }
  }

  const stopRecording = (confirm: boolean) => {
    setIsRecording(false)

    if (hasNativeSpeech && recognitionRef.current) {
      recognitionRef.current.stop()
      if (confirm && transcript.trim()) {
        onTranscript(transcript.trim())
      }
      setTranscript("")
    } else if (mediaRecorderRef.current) {
      mediaRecorderRef.current.onstop = () => {
        // Clean up microphone tracks
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop())
        }

        if (confirm) {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: "audio/webm",
          })

          toast.loading("Transcribing audio via AI...", { id: "transcribing" })

          transcriptMutation.mutate(audioBlob, {
            onSuccess: (data) => {
              toast.success("Transcription complete!", { id: "transcribing" })
              if (data.transcript.trim()) {
                onTranscript(data.transcript.trim())
              }
            },
            onError: (err) => {
              console.error(err)
              toast.error("Transcription failed", { id: "transcribing" })
            },
          })
        }
      }
      mediaRecorderRef.current.stop()
    }
  }

  const isPending = transcriptMutation.isPending

  return (
    <div className="flex items-center">
      {isRecording || isPending ? (
        <div className="flex h-12 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          <span
            className="mr-1 max-w-25 truncate text-xs font-medium text-red-500"
            title={isPending ? "Transcribing with AI..." : transcript}
          >
            {isPending ? "Transcribing..." : transcript || "Listening..."}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isPending}
            className="h-7 w-7 rounded-full p-0 text-red-600 hover:bg-red-500/20 hover:text-red-700"
            onClick={() => stopRecording(false)}
            title="Cancel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={isPending}
            className="h-7 rounded-full bg-red-500 px-3 text-xs text-white hover:bg-red-600"
            onClick={() => stopRecording(true)}
            title="Use Transcript"
          >
            Done
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
          disabled={disabled || isPending}
          onClick={startRecording}
          title={
            hasNativeSpeech
              ? "Start native voice input"
              : "Start AI voice input"
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" x2="12" y1="19" y2="22"></line>
          </svg>
        </Button>
      )}
    </div>
  )
}
