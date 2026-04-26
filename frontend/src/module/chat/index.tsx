import { useState, useRef, useEffect } from "react"
import toast from "react-hot-toast"

import {
  useProcessMessageMutation,
  type ProcessMessageResponse,
} from "@/api/ai"

import EmptyChat from "./empty"
import MessageInput from "./input"
import TaskActionConfirmation from "./cards"

type MessageType = {
  id: string
  sender: "user" | "ai"
  text?: string
  aiData?: ProcessMessageResponse
}

const ChatPage = () => {
  const [messages, setMessages] = useState<MessageType[]>([])

  const processMutation = useProcessMessageMutation()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const onSubmit = (data: { message: string }) => {
    if (!data.message.trim()) return

    const userMsg: MessageType = {
      id: Date.now().toString(),
      sender: "user",
      text: data.message,
    }

    setMessages((prev) => [...prev, userMsg])

    processMutation.mutate(
      { message: data.message },
      {
        onSuccess: (res) => {
          const aiMsg: MessageType = {
            id: (Date.now() + 1).toString(),
            sender: "ai",
            text: res.message,
            aiData: res,
          }
          setMessages((prev) => [...prev, aiMsg])
        },
        onError: () => {
          toast.error("Failed to process message")
        },
      }
    )
  }

  const renderAiContent = (msg: MessageType) => {
    if (!msg.aiData) return <p>{msg.text}</p>

    return <TaskActionConfirmation data={msg.aiData} />
  }

  return (
    <div className="mx-auto flex h-[calc(100vh)] max-w-3xl flex-col bg-background p-4 md:p-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <p className="text-sm text-muted-foreground">
          Manage tasks with natural language
        </p>
      </div>

      <div
        ref={scrollRef}
        className="mb-4 flex-1 space-y-4 overflow-y-auto scroll-smooth rounded-xl border bg-muted/10 p-4 pr-2 shadow-inner"
      >
        {messages.length === 0 && <EmptyChat />}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 md:max-w-[75%] ${
                msg.sender === "user"
                  ? "rounded-br-sm bg-primary text-primary-foreground"
                  : "rounded-bl-sm border bg-card shadow-sm"
              }`}
            >
              {msg.sender === "user" ? <p>{msg.text}</p> : renderAiContent(msg)}
            </div>
          </div>
        ))}
        {processMutation.isPending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border bg-card px-4 py-3 text-muted-foreground shadow-sm">
              <div className="h-2 w-2 animate-bounce rounded-full bg-primary/40" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.15s]" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.3s]" />
            </div>
          </div>
        )}
      </div>

      <MessageInput isLoading={processMutation.isPending} onSubmit={onSubmit} />
    </div>
  )
}

export default ChatPage
