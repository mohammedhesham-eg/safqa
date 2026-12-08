import { Badge } from "@/components/ui/badge";

const labels: Record<string, { text: string; variant: "default" | "secondary" | "outline" }> = {
  overpriced: { text: "غالي", variant: "outline" },
  bargain: { text: "لقطة", variant: "default" },
  below_value: { text: "أقل من قيمته", variant: "secondary" },
};

export function ValuationBadge({ valuation }: { valuation: string | null }) {
  if (!valuation) {
    return null;
  }

  const item = labels[valuation];

  if (!item) {
    return null;
  }

  return <Badge variant={item.variant}>{item.text}</Badge>;
}
