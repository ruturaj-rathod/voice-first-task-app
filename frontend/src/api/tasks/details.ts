import { useQuery } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"
import type { TaskResponse } from "./types"

export function useGetTaskByIdQuery(id: string) {
  return useQuery<TaskResponse, AxiosError<ApiError> | Error>({
    queryKey: ["task-detail", id],
    queryFn: async () => {
      const { data } = await AxiosClient.get(`/tasks/${id}`)
      return data
    },
    enabled: !!id,
  })
}
