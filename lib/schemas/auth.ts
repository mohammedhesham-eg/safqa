import { z } from "zod";

export const emailSchema = z.email("اكتب إيميل صحيح");

export const passwordSchema = z
  .string()
  .min(8, "الباسورد لازم 8 حروف على الأقل")
  .regex(/[A-Za-z]/, "لازم فيه حرف")
  .regex(/[0-9]/, "لازم فيه رقم");

export const registerSchema = z.object({
  fullName: z.string().min(2, "الاسم قصير").max(80),
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(["seller", "buyer"]),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "اكتب الباسورد"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
