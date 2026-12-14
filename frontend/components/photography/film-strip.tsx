import { cn } from "@/lib/cn";

// Each frame gets its own soft tone so the strip does not look flat.
const tones = [
  "bg-[linear-gradient(160deg,var(--color-surface-2),var(--color-surface)_70%)]",
  "bg-[linear-gradient(200deg,var(--color-surface-2),var(--color-canvas)_80%)]",
  "bg-[radial-gradient(70%_60%_at_30%_30%,var(--color-surface-2),var(--color-surface))]",
  "bg-[linear-gradient(to_top,var(--color-surface-2),var(--color-surface)_60%)]",
  "bg-[radial-gradient(60%_70%_at_70%_60%,var(--color-surface-2),var(--color-canvas))]",
  "bg-[linear-gradient(120deg,var(--color-surface),var(--color-surface-2)_55%,var(--color-surface))]",
];

function Sprockets() {
  return (
    <div className="flex justify-between gap-2 px-2 py-1.5">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-2 w-3 shrink-0 rounded-[2px] bg-canvas",
            // fewer holes on small screens
            i >= 12 && i < 18 && "hidden sm:block",
            i >= 18 && "hidden lg:block",
          )}
        />
      ))}
    </div>
  );
}

/**
 * A strip of 35mm film with empty frames: a placeholder for the gallery
 * while photos are being prepared. Purely decorative.
 */
export function FilmStrip({
  frames = 6,
  start = 1,
  caption = "Gallery in preparation",
}: {
  frames?: number;
  /** Number printed on the first frame. */
  start?: number;
  caption?: string;
}) {
  return (
    <figure>
      <div
        aria-hidden
        className="overflow-hidden rounded-md border border-line-strong/60 bg-surface-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]"
      >
        <Sprockets />
        <div className="flex gap-2 px-2">
          {Array.from({ length: frames }, (_, i) => (
            <div
              key={i}
              className={cn(
                "relative aspect-[3/2] min-w-0 flex-1 overflow-hidden rounded-[3px] border border-line",
                tones[(start - 1 + i) % tones.length],
                // show 3 frames on phones, 4 on tablets, all on desktop
                i === 3 && "hidden sm:block",
                i >= 4 && "hidden lg:block",
              )}
            >
              <div className="absolute inset-x-0 top-[62%] h-px bg-fg-subtle/15" />
              <span className="absolute bottom-1.5 left-2 font-mono text-[0.625rem] text-fg-subtle">
                {String(start + i).padStart(2, "0")}
                <span className="text-accent/80">A</span>
              </span>
            </div>
          ))}
        </div>
        <Sprockets />
        <div className="flex justify-between px-3 pb-1.5 font-mono text-[0.5625rem] tracking-widest text-fg-subtle/80 uppercase">
          <span>Mohan G.C. · Kathmandu</span>
          <span className="hidden sm:inline">135 · Contact sheet</span>
        </div>
      </div>
      <figcaption className="mt-6 flex items-center gap-3 font-mono text-label text-fg-subtle uppercase">
        <span className="size-1.5 rounded-full bg-accent" />
        {caption}
      </figcaption>
    </figure>
  );
}
