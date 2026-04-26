import { z } from "zod";

import { taskResponseSchema } from "./task.js";

export const processMessageSchema = z.object({
  message: z.string().trim().min(1, "Message is required"),
});

export type ProcessMessageBody = z.infer<typeof processMessageSchema>;

export const aiMessageProcessResponseTransformSchema = z
  .object({
    action: z.string(),
    message: z.string().optional(),
    task: taskResponseSchema.optional(),
    existingTask: taskResponseSchema.optional(),
    extractedInfo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        dueDate: z.date().nullable().optional(),
        status: z.enum(["incomplete", "completed", "canceled"]).optional(),
      })
      .optional(),
  })
  .loose()
  .transform((data) => ({
    action: data.action,
    message: data.message,
    task: data.task || data.existingTask,
    extractedInfo: data.extractedInfo,
    existingTask: data.existingTask,
  }));
