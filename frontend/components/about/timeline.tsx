import { timeline, type TimelineItem } from "@/content/experience";

/** Work, education and training as one vertical list. */
export function Timeline({
  items = timeline,
  showDetails = true,
}: {
  items?: TimelineItem[];
  showDetails?: boolean;
}) {
  return (
    <ol className="border-t border-line">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6 sm:py-8"
        >
          <p className="font-mono text-label text-fg-subtle uppercase sm:col-span-3">
            {item.when}
            <span className="mt-1 block text-accent">{item.kind}</span>
          </p>
          <div className="sm:col-span-9">
            <h3 className="text-h3">{item.title}</h3>
            <p className="mt-1 text-fg-muted">{item.place}</p>
            {showDetails && item.details ? (
              <ul className="mt-4 space-y-2 text-fg-muted">
                {item.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-fg-subtle" />
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
