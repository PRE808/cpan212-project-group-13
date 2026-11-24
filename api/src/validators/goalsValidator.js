
import { z } from "zod";

const goalFields = {
  name: z.string().trim().min(1, "Name is required"),
  targetBooks: z.number().int().min(1, "Target must be at least 1"),
  year: z.number().int().min(1, "Year is required"),
  description: z.string().optional(),
  userId: z.string().trim().min(1, "User ID is required")
};

export const createGoalSchema = z.object(goalFields);

export const updateGoalSchema = z
  .object(goalFields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update"
  });
