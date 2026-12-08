export function FormMessage({ error, success }: { error?: string; success?: boolean }) {
  if (!error && !success) {
    return null;
  }

  return (
    <p className={error ? "text-sm text-destructive" : "text-sm text-primary"}>
      {error ?? "اتحفظ."}
    </p>
  );
}
