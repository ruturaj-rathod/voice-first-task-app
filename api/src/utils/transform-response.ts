import z from "zod";

export const transformResponse = <T>(
  schema: z.ZodSchema<T>,
  data: unknown,
): T => {
  return schema.parse(data);
};
