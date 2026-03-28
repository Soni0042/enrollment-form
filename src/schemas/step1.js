// schemas/step1.js
import { z } from "zod";

export const step1Schema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60)
    .regex(/^[A-Za-z ]+$/, "Only alphabets allowed"),

  email: z.string().email("Invalid email"),

  mobile: z.string().regex(/^[6-9]\d{9}$/, "Invalid mobile"),

  class: z.enum(["9", "10", "11", "12"]),
  board: z.enum(["CBSE", "ICSE", "State Board"]),
  language: z.enum(["English", "Hindi", "Hinglish"]),
});
