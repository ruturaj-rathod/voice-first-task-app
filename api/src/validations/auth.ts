import { z } from "zod";

export const signupBodySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email format").trim().toLowerCase(),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters"),
});

export type SignupBody = z.infer<typeof signupBodySchema>;

export const loginBodySchema = z.object({
  email: z.email("Invalid email format").trim().toLowerCase(),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters"),
});

export type LoginBody = z.infer<typeof loginBodySchema>;

export const userResponseSchema = z
  .object({
    _id: z.any(),
    name: z.string(),
    email: z.string(),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional(),
  })
  .loose()
  .transform((data) => ({
    id: data._id.toString(),
    name: data.name,
    email: data.email,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  }));

export const authResponseSchema = z
  .object({
    user: userResponseSchema,
    token: z.string(),
  })
  .loose()
  .transform((data) => ({ user: data.user, token: data.token }));
