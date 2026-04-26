import type { TaskResponse, TaskStatus } from "../tasks";

export interface ProcessMessageBody {
  message: string;
}

export type AIAction =
  | "created"
  | "confirm_create"
  | "confirm_update"
  | "confirm_delete"
  | "fetch"
  | "not_found"
  | "unknown";

export interface ExtractedInfo {
  title?: string;
  description?: string;
  dueDate?: string | null;
  status?: TaskStatus;
}

export interface ProcessMessageResponse {
  action: AIAction;
  message?: string;
  task?: TaskResponse;
  existingTask?: TaskResponse;
  extractedInfo?: ExtractedInfo;
}
