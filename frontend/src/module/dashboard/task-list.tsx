import { useState } from "react"
import { useGetTasksQuery } from "@/api/tasks"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const TaskList = () => {
  const [page, setPage] = useState(1)
  const limit = 10

  const { data, isLoading, isError } = useGetTasksQuery({ page, limit })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500/20 bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "incomplete":
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
      case "canceled":
        return "bg-muted text-muted-foreground hover:bg-muted/80"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  if (isError) {
    return (
      <div className="p-4 text-center text-red-500">Failed to load tasks</div>
    )
  }

  return (
    <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="border-b bg-muted/20 p-6 pb-4">
        <h3 className="text-lg font-semibold">Recent Tasks</h3>
        <p className="text-sm text-muted-foreground">
          Manage and view your task directory.
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/10">
              <TableHead className="w-75">Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    Loading tasks...
                  </div>
                </TableCell>
              </TableRow>
            ) : data?.tasks.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-32 text-center text-muted-foreground"
                >
                  No tasks found.
                </TableCell>
              </TableRow>
            ) : (
              data?.tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.title}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`font-medium capitalize ${getStatusColor(task.status)}`}
                    >
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {task.dueDate ? (
                      new Date(task.dueDate).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-75 truncate text-muted-foreground">
                    {task.description || "-"}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {!isLoading && data && data.totalPages > 1 && (
        <div className="flex items-center justify-between border-t bg-muted/20 p-4">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium">{(page - 1) * limit + 1}</span> to{" "}
            <span className="font-medium">
              {Math.min(page * limit, data.total)}
            </span>{" "}
            of <span className="font-medium">{data.total}</span> tasks
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <div className="px-2 text-sm font-medium">
              {page} / {data.totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              disabled={page === data.totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
