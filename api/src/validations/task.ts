import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().optional().default(""),
  dueDate: z.coerce.date().optional().nullable(),
});

export type CreateTaskBody = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").optional(),
  description: z.string().optional(),
  dueDate: z.coerce.date().optional().nullable(),
  status: z.enum(["incomplete", "completed", "canceled"]).optional(),
});

export type UpdateTaskBody = z.infer<typeof updateTaskSchema>;

export const getTasksQuerySchema = z.object({
  status: z.enum(["incomplete", "completed", "canceled"]).optional(),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(10),
});

export type GetTasksQuery = z.infer<typeof getTasksQuerySchema>;

export const taskIdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Task id is not valid"),
});

export const taskResponseSchema = z
  .object({
    _id: z.any(),
    title: z.string(),
    description: z.string(),
    dueDate: z.date().nullable().optional(),
    createdBy: z.any(),
    status: z.string(),
    completedAt: z.date().nullable().optional(),
  })
  .loose()
  .transform((data) => ({
    id: data._id.toString(),
    title: data.title,
    description: data.description,
    dueDate: data.dueDate,
    createdBy: data.createdBy.toString(),
    status: data.status,
    completedAt: data.completedAt,
  }));

export const tasksResponseSchema = z.object({
  tasks: z.array(taskResponseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
});
