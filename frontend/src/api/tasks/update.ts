import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"
import type { TaskResponse, TaskStatus } from "./types"

export interface UpdateTaskBody {
  title?: string
  description?: string
  dueDate?: string | null
  status?: TaskStatus
}

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient()

  return useMutation<
    TaskResponse,
    AxiosError<ApiError> | Error,
    { id: string; body: UpdateTaskBody }
  >({
    mutationFn: async ({ id, body }) => {
      const { data } = await AxiosClient.patch(`/tasks/${id}`, body)
      return data
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["task-detail", variables.id] })
      queryClient.invalidateQueries({ queryKey: ["tasks"] })
    },
  })
}
