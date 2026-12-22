import { z } from "zod";

export const courseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(6, "El título debe tener al menos 6 caracteres."),
  summary: z
    .string()
    .trim()
    .min(20, "Describe el curso en al menos 20 caracteres.")
    .max(200, "Máximo 200 caracteres."),
});
