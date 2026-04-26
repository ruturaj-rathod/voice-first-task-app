import { useMutation } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"

export interface TranscriptResponse {
  transcript: string
}

export function useTranscriptMutation() {
  return useMutation<
    TranscriptResponse,
    AxiosError<ApiError> | Error,
    File | Blob
  >({
    mutationFn: async (audioFile) => {
      const formData = new FormData()
      formData.append("audio", audioFile, "recording.webm")

      const { data } = await AxiosClient.post("/ai/transcript", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      return data
    },
  })
}
