// schemas/step3.js
import { z } from "zod";

export const step3Schema = z.object({
  pin: z.string().regex(/^\d{6}$/, "Invalid PIN"),

  state: z.string().min(1, "State required"),
  city: z.string().min(1, "City required"),

  address: z
    .string()
    .min(10, "Address too short")
    .max(120, "Address too long"),

  guardianName: z.string().min(2, "Enter valid name"),

  guardianMobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile"),

  plan: z.enum(["Quarterly", "Half-Yearly", "Annual"]),

  paymentMode: z.enum(["UPI", "Card", "NetBanking"]),
});
