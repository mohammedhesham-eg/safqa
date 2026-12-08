"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { toggleFavoriteAction } from "@/lib/actions/favorites";
import { Button } from "@/components/ui/button";

export function FavoriteButton({
  businessId,
  initial,
}: {
  businessId: string;
  initial: boolean;
}) {
  const [saved, setSaved] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={pending}
        data-saved={saved ? "true" : "false"}
        onClick={() => {
          setError(null);
          startTransition(async () => {
            const result = await toggleFavoriteAction(businessId);

            if ("error" in result && result.error === "signin") {
              router.push(`/login?next=/businesses/${businessId}`);
              return;
            }

            if ("error" in result) {
              setError("مقدرناش نحفظ التغيير، جرّب تاني.");
              return;
            }

            setSaved((value) => !value);
          });
        }}
      >
        {saved ? "محفوظ ♥" : "احفظ ♡"}
      </Button>
      {error ? <span className="text-xs text-destructive">{error}</span> : null}
    </div>
  );
}
