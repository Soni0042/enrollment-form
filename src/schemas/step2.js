// schemas/step2.js
import { z } from "zod";

export const step2Schema = z
  .object({
    subjects: z.array(z.string()),

    goal: z.enum([
      "Board Excellence",
      "Concept Mastery",
      "Competitive Prep",
    ]),

    studyHours: z
      .number({ invalid_type_error: "Enter study hours" })
      .min(1, "Minimum 1 hour")
      .max(40, "Max 40 hours"),

    scholarship: z.boolean(),

    percentage: z.number().min(0).max(100).optional(),
    achievements: z.string().optional(),

    class: z.string(),
  })
  .superRefine((data, ctx) => {
    const minSubjects =
      data.class === "9" || data.class === "10" ? 2 : 3;

    if (data.subjects.length < minSubjects) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Select at least ${minSubjects} subjects`,
        path: ["subjects"],
      });
    }

    if (data.scholarship && data.percentage === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Percentage is required",
        path: ["percentage"],
      });
    }
  });

