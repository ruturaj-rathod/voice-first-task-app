import { useState } from "react"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import { useDeleteTaskMutation, type TaskResponse } from "@/api/tasks"

export const DeleteCard = ({ targetTask }: { targetTask: TaskResponse }) => {
  const [status, setStatus] = useState<"pending" | "confirmed" | "cancelled">(
    "pending"
  )
  const deleteMutation = useDeleteTaskMutation()

  const handleConfirm = () => {
    deleteMutation.mutate(targetTask.id, {
      onSuccess: () => {
        toast.success("Task deleted successfully!")
        setStatus("confirmed")
      },
      onError: () => toast.error("Failed to delete task"),
    })
  }

  const handleCancel = () => {
    setStatus("cancelled")
  }

  return (
    <div className="mt-2 space-y-3 rounded-md border border-red-500/20 bg-red-500/10 p-3 text-left shadow-sm">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-red-600">Review Action: Delete Task</p>
        {status === "confirmed" && (
          <span className="rounded bg-red-200 px-2 py-1 text-xs font-medium text-red-700">
            Deleted
          </span>
        )}
        {status === "cancelled" && (
          <span className="rounded bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
            Cancelled
          </span>
        )}
      </div>

      <div className="rounded border border-border/50 bg-background/80 p-2">
        <span className="mb-1 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Target Task
        </span>
        <p className="font-medium">{targetTask.title}</p>
        <p className="text-xs text-muted-foreground">
          Status: {targetTask.status}
        </p>
      </div>

      {status === "pending" && (
        <div className="flex gap-2 pt-1">
          <Button
            size="sm"
            variant="destructive"
            onClick={handleConfirm}
            disabled={deleteMutation.isPending}
          >
            Delete Task
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleCancel}
            disabled={deleteMutation.isPending}
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  )
}
