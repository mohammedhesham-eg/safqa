import { z } from "zod";
import { GOVERNORATES, INDUSTRIES } from "@/lib/constants";

export const businessSchema = z
  .object({
    title: z.string().min(3, "العنوان لازم 3 حروف على الأقل").max(120, "العنوان طويل"),
    industry: z.enum(INDUSTRIES),
    governorate: z.enum(GOVERNORATES),
    city: z.string().max(80).optional().or(z.literal("")),
    description: z.string().min(40, "الوصف لازم 40 حرف على الأقل").max(5000),
    established_year: z.coerce.number().int().min(1900).max(2100),
    employees: z.coerce.number().int().min(0).max(100000),
    asking_price_egp: z.coerce.number().int().positive("السعر لازم يكون أكبر من صفر"),
    sale_type: z.enum(["full", "partial"]),
    share_percent: z.coerce.number().int().min(1).max(100).optional(),
    monthly_revenue_egp: z.coerce.number().int().min(0),
    monthly_profit_egp: z.coerce.number().int().min(0),
    assets_included: z.string().max(2000).optional().or(z.literal("")),
    facebook: z.string().url().optional().or(z.literal("")),
    instagram: z.string().url().optional().or(z.literal("")),
    website: z.string().url().optional().or(z.literal("")),
  })
  .refine(
    (value) => value.sale_type === "full" || (value.share_percent ?? 0) >= 1,
    { message: "لازم تحدد نسبة البيع لو البيع جزئي", path: ["share_percent"] }
  );

export type BusinessInput = z.infer<typeof businessSchema>;
