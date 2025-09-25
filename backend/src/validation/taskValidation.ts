import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters")
    .trim(),
  description: z.string()
    .max(1000, "Description must be less than 1000 characters")
    .trim()
    .optional()
});

export const updateTaskSchema = z.object({
  title: z.string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters")
    .trim()
    .optional(),
  description: z.string()
    .max(1000, "Description must be less than 1000 characters")
    .trim()
    .optional(),
  completed: z.boolean().optional()
}).refine(data => data.title !== undefined || data.description !== undefined || data.completed !== undefined, {
  message: "At least one field (title, description, or completed) must be provided"
});

export const taskParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, "Invalid task ID")
});