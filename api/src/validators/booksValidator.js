
import { z } from "zod";

const bookFields = {
  title: z.string().trim().min(1, "Title is required"),
  author: z.string().trim().min(1, "Author is required"),
  status: z.enum(
    ["want-to-read", "reading", "finished"],
    { error: "Status must be want-to-read, reading, or finished" }
  ),
  rating: z.number().min(1).max(5).optional(),
  notes: z.string().optional(),
  publishedYear: z.number().int().min(1).optional(),
  userId: z.string().trim().min(1, "User ID is required")
};

export const createBookSchema = z.object(bookFields);

export const updateBookSchema = z
  .object(bookFields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update"
  });
