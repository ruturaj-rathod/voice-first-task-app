/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from "react"

import { Button } from "@/components/ui/button"

interface VoiceInputProps {
  onTranscript: (text: string) => void
  disabled?: boolean
}

export const VoiceInput = ({ onTranscript, disabled }: VoiceInputProps) => {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    // Check for browser support
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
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
  }, [])

  const startRecording = () => {
    if (recognitionRef.current) {
      setTranscript("")
      recognitionRef.current.start()
      setIsRecording(true)
    } else {
      alert(
        "Your browser does not support speech recognition. We will add hybrid support later."
      )
    }
  }

  const stopRecording = (confirm: boolean) => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsRecording(false)
      if (confirm && transcript.trim()) {
        onTranscript(transcript.trim())
      }
      setTranscript("")
    }
  }

  return (
    <div className="flex items-center">
      {isRecording ? (
        <div className="flex h-12 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          <span
            className="mr-1 max-w-25 truncate text-xs font-medium text-red-500"
            title={transcript}
          >
            {transcript || "Listening..."}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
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
          disabled={disabled}
          onClick={startRecording}
          title="Start voice input"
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
