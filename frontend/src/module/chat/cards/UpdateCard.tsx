import { useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { type ExtractedInfo } from "@/api/ai";
import { useUpdateTaskMutation, type TaskResponse } from "@/api/tasks";

export const UpdateCard = ({ targetTask, extractedInfo }: { targetTask: TaskResponse; extractedInfo: ExtractedInfo }) => {
  const [status, setStatus] = useState<"pending" | "confirmed" | "cancelled">("pending");
  const updateMutation = useUpdateTaskMutation();

  const handleConfirm = () => {
    updateMutation.mutate({
      id: targetTask.id,
      body: {
        title: extractedInfo.title,
        description: extractedInfo.description,
        dueDate: extractedInfo.dueDate,
        status: extractedInfo.status,
      }
    }, {
      onSuccess: () => {
        toast.success("Task updated successfully!");
        setStatus("confirmed");
      },
      onError: () => toast.error("Failed to update task"),
    });
  };

  const handleCancel = () => {
    setStatus("cancelled");
  };

  return (
    <div className="mt-2 space-y-3 rounded-md border bg-background/50 p-3 shadow-sm text-left">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground">Review Action: Update Task</p>
        {status === "confirmed" && <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">Confirmed</span>}
        {status === "cancelled" && <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">Cancelled</span>}
      </div>

      <div className="rounded border border-border/50 bg-muted/30 p-2">
        <span className="mb-1 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Target Task
        </span>
        <p className="font-medium">{targetTask.title}</p>
        <p className="text-xs text-muted-foreground">Status: {targetTask.status}</p>
      </div>

      <div className="rounded border border-primary/20 bg-primary/5 p-2">
        <span className="mb-1 block text-xs font-medium tracking-wider text-primary uppercase">
          Changes to Apply
        </span>
        <ul className="space-y-1">
          {extractedInfo.title && (
            <li><span className="opacity-70">Title:</span> {extractedInfo.title}</li>
          )}
          {extractedInfo.description && (
            <li><span className="opacity-70">Desc:</span> {extractedInfo.description}</li>
          )}
          {extractedInfo.dueDate && (
            <li><span className="opacity-70">Due:</span> {new Date(extractedInfo.dueDate).toLocaleDateString()}</li>
          )}
          {extractedInfo.status && (
            <li><span className="opacity-70">Status:</span> {extractedInfo.status}</li>
          )}
        </ul>
      </div>

      {status === "pending" && (
        <div className="flex gap-2 pt-1">
          <Button size="sm" onClick={handleConfirm} disabled={updateMutation.isPending}>
            Confirm
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} disabled={updateMutation.isPending}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};
