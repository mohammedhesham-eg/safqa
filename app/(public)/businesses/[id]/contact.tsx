type Links = {
  facebook?: string | null;
  instagram?: string | null;
  website?: string | null;
};

export function ContactLinks({ links }: { links: Links | null }) {
  const entries = [
    { label: "فيسبوك", href: links?.facebook },
    { label: "إنستجرام", href: links?.instagram },
    { label: "الموقع", href: links?.website },
  ].filter((entry) => Boolean(entry.href));

  if (entries.length === 0) {
    return null;
  }

  return (
    <section className="space-y-2">
      <h2 className="font-medium">تلاقيهم على النت</h2>
      <ul className="flex flex-wrap gap-3 text-sm">
        {entries.map((entry) => (
          <li key={entry.label}>
            <a
              href={entry.href as string}
              target="_blank"
              rel="noreferrer nofollow"
              className="underline"
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
