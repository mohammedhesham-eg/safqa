"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">حصلت مشكلة</h1>
      <p className="text-muted-foreground">جرّب تاني. لو بتتكرر، ابعتلي الكود ده.</p>
      <p className="font-mono text-xs text-muted-foreground">{error.digest ?? "no-code"}</p>
      <Button onClick={reset}>جرّب تاني</Button>
    </div>
  );
}
