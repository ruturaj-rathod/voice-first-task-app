import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { VoiceInput } from "./voice"

interface MessageInputProps {
  isLoading?: boolean
  onSubmit: (data: { message: string }) => void
}

const MessageInput: React.FC<MessageInputProps> = (props) => {
  const { onSubmit, isLoading = false } = props
  const { register, handleSubmit, reset, getValues, setValue } = useForm<{
    message: string
  }>()

  const handleOnSubmit = (data: { message: string }) => {
    if (!data.message.trim()) return
    onSubmit(data)
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(handleOnSubmit)}
      className="flex items-center gap-2"
    >
      <Input
        {...register("message")}
        placeholder="Type your request..."
        className="h-12 flex-1 rounded-xl border-muted bg-muted/50 focus-visible:bg-background"
        autoComplete="off"
        disabled={isLoading}
      />
      <VoiceInput
        onTranscript={(text) => {
          const current = getValues("message") || ""
          setValue("message", current ? `${current} ${text}` : text)
        }}
        disabled={isLoading}
      />
      <Button
        type="submit"
        size="lg"
        className="h-12 rounded-xl px-6"
        disabled={isLoading}
      >
        Send
      </Button>
    </form>
  )
}

export default MessageInput
