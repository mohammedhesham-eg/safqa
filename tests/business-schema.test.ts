import { describe, expect, it } from "vitest";
import { businessSchema } from "@/lib/schemas/business";

const base = {
  title: "Cafe in Maadi",
  industry: "Cafe and restaurant",
  governorate: "Cairo",
  city: "Maadi",
  description: "A working cafe with regular customers and a full kitchen.",
  established_year: 2018,
  employees: 6,
  asking_price_egp: 1500000,
  sale_type: "full",
  monthly_revenue_egp: 200000,
  monthly_profit_egp: 45000,
  assets_included: "Kitchen equipment",
  facebook: "",
  instagram: "",
  website: "",
};

describe("businessSchema", () => {
  it("accepts a complete full-sale listing", () => {
    expect(businessSchema.safeParse(base).success).toBe(true);
  });

  it("rejects a zero asking price", () => {
    expect(businessSchema.safeParse({ ...base, asking_price_egp: 0 }).success).toBe(false);
  });

  it("requires a share percent for a partial sale", () => {
    expect(businessSchema.safeParse({ ...base, sale_type: "partial" }).success).toBe(false);
  });

  it("rejects a social link that is not a URL", () => {
    expect(businessSchema.safeParse({ ...base, website: "not-a-link" }).success).toBe(false);
  });
});
