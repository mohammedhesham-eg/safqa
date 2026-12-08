import { ValuationBadge } from "@/components/valuation-badge";

export function ValuationNote({
  valuation,
  note,
}: {
  valuation: string | null;
  note: string | null;
}) {
  if (!valuation) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm">
      <ValuationBadge valuation={valuation} />
      <span className="text-muted-foreground">اتقيّم من فريقنا</span>
      {note ? <span className="w-full text-muted-foreground">{note}</span> : null}
    </div>
  );
}
