import { useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { type ExtractedInfo } from "@/api/ai";
import { useCreateTaskMutation } from "@/api/tasks";

export const CreateCard = ({ extractedInfo }: { extractedInfo: ExtractedInfo }) => {
  const [status, setStatus] = useState<"pending" | "confirmed" | "cancelled">("pending");
  const createMutation = useCreateTaskMutation();

  const handleConfirm = () => {
    createMutation.mutate({
      title: extractedInfo.title || "",
      description: extractedInfo.description,
      dueDate: extractedInfo.dueDate,
    }, {
      onSuccess: () => {
        toast.success("Task created successfully!");
        setStatus("confirmed");
      },
      onError: () => toast.error("Failed to create task"),
    });
  };

  const handleCancel = () => {
    setStatus("cancelled");
  };

  return (
    <div className="mt-2 space-y-3 rounded-md border bg-background/50 p-3 shadow-sm text-left">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground">Review Action: Create Task</p>
        {status === "confirmed" && <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">Confirmed</span>}
        {status === "cancelled" && <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">Cancelled</span>}
      </div>

      <div className="rounded border border-primary/20 bg-primary/5 p-2">
        <span className="mb-1 block text-xs font-medium tracking-wider text-primary uppercase">
          Task Details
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
        </ul>
      </div>

      {status === "pending" && (
        <div className="flex gap-2 pt-1">
          <Button size="sm" onClick={handleConfirm} disabled={createMutation.isPending}>
            Confirm
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} disabled={createMutation.isPending}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};
