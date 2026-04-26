import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"
import type { TaskResponse, TaskStatus } from "./types"

export interface GetTasksQuery {
  status?: TaskStatus
  page?: number
  limit?: number
}

export interface TasksResponse {
  tasks: TaskResponse[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export function useGetTasksQuery(params: GetTasksQuery = {}) {
  return useQuery<TasksResponse, AxiosError<ApiError> | Error>({
    queryKey: ["tasks", params],
    queryFn: async () => {
      const { data } = await AxiosClient.get("/tasks", { params })
      return data
    },
    placeholderData: keepPreviousData,
  })
}
