export const VALUATION_BANDS = {
  belowValueMax: 1,
  bargainMax: 1.5,
  fairMax: 3,
} as const;

export function multipleOfAnnualProfit(
  askingPrice: number,
  monthlyProfit: number
): number | null {
  const annual = monthlyProfit * 12;

  if (annual <= 0) {
    return null;
  }

  return Number((askingPrice / annual).toFixed(2));
}

export function suggestValuation(multiple: number | null): string | null {
  if (multiple === null) {
    return null;
  }

  if (multiple < VALUATION_BANDS.belowValueMax) {
    return "below_value";
  }

  if (multiple < VALUATION_BANDS.bargainMax) {
    return "bargain";
  }

  if (multiple > VALUATION_BANDS.fairMax) {
    return "overpriced";
  }

  return null;
}
