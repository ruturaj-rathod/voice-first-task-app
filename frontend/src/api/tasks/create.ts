import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"
import type { TaskResponse } from "./types"

export interface CreateTaskBody {
  title: string
  description?: string
  dueDate?: string | null
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient()

  return useMutation<
    TaskResponse,
    AxiosError<ApiError> | Error,
    CreateTaskBody
  >({
    mutationFn: async (body: CreateTaskBody) => {
      const { data } = await AxiosClient.post("/tasks", body)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] })
    },
  })
}
