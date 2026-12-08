import { z } from "zod";

export const purchaseRequestSchema = z.object({
  business_id: z.string().uuid(),
  message: z
    .string()
    .min(20, "اكتب ٢٠ حرف على الأقل عشان البايع يعرف إنك جاد")
    .max(2000, "الرسالة طويلة أوي"),
  budget_egp: z.coerce.number().int().positive().optional(),
  phone: z
    .string()
    .min(8, "اكتب رقم تليفون نقدر نوصلك عليه")
    .max(20)
    .regex(/^[+0-9\s-]+$/, "أرقام ومسافات و+ بس"),
});

export type PurchaseRequestInput = z.infer<typeof purchaseRequestSchema>;
