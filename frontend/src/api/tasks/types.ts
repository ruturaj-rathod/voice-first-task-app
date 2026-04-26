export type TaskStatus = "incomplete" | "completed" | "canceled"

export interface TaskResponse {
  id: string
  title: string
  description: string
  dueDate?: string | null
  createdBy: string
  status: TaskStatus | string
  completedAt?: string | null
}
