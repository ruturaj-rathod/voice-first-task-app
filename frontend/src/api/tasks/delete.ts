import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient()

  return useMutation<{ message: string }, AxiosError<ApiError> | Error, string>(
    {
      mutationFn: async (id: string) => {
        const { data } = await AxiosClient.delete(`/tasks/${id}`)
        return data
      },
      onSuccess: (_, id) => {
        queryClient.invalidateQueries({ queryKey: ["task-detail", id] })
        queryClient.invalidateQueries({ queryKey: ["tasks"] })
      },
    }
  )
}
