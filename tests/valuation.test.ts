import { describe, expect, it } from "vitest";
import { multipleOfAnnualProfit, suggestValuation } from "@/lib/valuation";

describe("valuation", () => {
  it("computes the multiple of annual profit", () => {
    expect(multipleOfAnnualProfit(1200000, 50000)).toBe(2);
  });

  it("returns null when there is no profit", () => {
    expect(multipleOfAnnualProfit(1200000, 0)).toBeNull();
  });

  it("flags overpriced above the fair band", () => {
    expect(suggestValuation(5)).toBe("overpriced");
  });

  it("flags a bargain below the bargain band", () => {
    expect(suggestValuation(1.2)).toBe("bargain");
  });

  it("returns nothing inside the fair band", () => {
    expect(suggestValuation(2)).toBeNull();
  });
});
