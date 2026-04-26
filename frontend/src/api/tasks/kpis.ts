import { useQuery } from "@tanstack/react-query"
import type { AxiosError } from "axios"

import { AxiosClient } from "../axios-client"

export interface TaskKPIs {
  totalTasks: number
  completedTasks: number
  incompleteTasks: number
  canceledTasks: number
  overdueTasks: number
  completedOnTime: number
  completedLate: number
  completionRate: number
}

export function useGetTaskKPIsQuery() {
  return useQuery<TaskKPIs, AxiosError<ApiError> | Error>({
    queryKey: ["tasks", "kpis"],
    queryFn: async () => {
      const { data } = await AxiosClient.get("/tasks/kpi")
      return data
    },
  })
}
