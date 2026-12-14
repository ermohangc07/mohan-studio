import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/**
 * A drawn browser window that hints at what a project looks like. It is
 * abstract and decorative (hidden from screen readers). When the project
 * has a real screenshot in `image`, the screenshot is shown instead.
 */
export function ProjectPreview({
  project,
  size = "card",
  priority = false,
}: {
  project: Project;
  size?: "card" | "hero";
  priority?: boolean;
}) {
  const url =
    project.preview === "news" ? "newsroom.local/live" : "shop.local/products";

  return (
    <div
      aria-hidden
      className={cn(
        "flex flex-col overflow-hidden rounded-image border border-line bg-canvas shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]",
        size === "hero" ? "aspect-[16/9]" : "aspect-[16/10]",
      )}
    >
      {/* Window bar: three dots and an address pill */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
        <div className="mx-auto flex h-5 w-1/2 items-center justify-center rounded-full bg-canvas font-mono text-[0.625rem] text-fg-subtle">
          {url}
        </div>
        <div className="w-10" />
      </div>

      <div className="@container relative min-h-0 flex-1">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            priority={priority}
            sizes={size === "hero" ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover object-top"
          />
        ) : project.preview === "news" ? (
          <NewsScreen />
        ) : (
          <ShopScreen />
        )}
      </div>
    </div>
  );
}

function Line({ className }: { className?: string }) {
  return <div className={cn("h-2 rounded-full bg-line @2xl:h-3", className)} />;
}

const waveDelays = [0, 160, 320, 80, 400, 240, 560, 120, 480, 200, 360, 40];

/* News: a live studio frame with an anchor desk, headline and waveform. */
function NewsScreen() {
  return (
    <div className="grid h-full grid-cols-5 gap-3 p-3 sm:p-4 @2xl:gap-6 @2xl:p-8">
      <div className="relative col-span-3 overflow-hidden rounded-md border border-line bg-[linear-gradient(to_bottom,var(--color-surface-2),var(--color-surface))]">
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-sm bg-danger px-1.5 py-0.5 font-mono text-[0.5625rem] font-semibold text-canvas @2xl:top-4 @2xl:left-4 @2xl:gap-1.5 @2xl:px-2.5 @2xl:py-1 @2xl:text-xs">
          <span className="size-1.5 animate-pulse rounded-full bg-canvas motion-reduce:animate-none" />
          LIVE
        </span>
        {/* anchor silhouette */}
        <div className="absolute bottom-[30%] left-1/2 flex -translate-x-1/2 flex-col items-center">
          <div className="size-7 rounded-full bg-line-strong sm:size-9 @2xl:size-20" />
          <div className="mt-1 h-8 w-16 rounded-t-2xl bg-line-strong sm:h-10 sm:w-20 @2xl:mt-2 @2xl:h-24 @2xl:w-44 @2xl:rounded-t-[3rem]" />
        </div>
        {/* desk */}
        <div className="absolute inset-x-3 bottom-[18%] h-[14%] rounded-sm bg-surface-2 ring-1 ring-line" />
        {/* lower third */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-canvas/80 px-2 py-1.5">
          <span className="h-3 w-1 bg-accent" />
          <Line className="h-1.5 w-1/2 bg-fg-subtle/50" />
        </div>
      </div>
      <div className="col-span-2 flex flex-col gap-2 py-1 @2xl:gap-4">
        <Line className="w-full bg-fg-subtle/40" />
        <Line className="w-4/5 bg-fg-subtle/40" />
        <Line className="mt-1 w-full" />
        <Line className="w-3/4" />
        <Line className="w-5/6" />
        {/* audio waveform: the AI anchor's voice */}
        <div className="mt-auto flex h-8 items-end gap-[3px] @2xl:h-28 @2xl:gap-2">
          {waveDelays.map((delay, i) => (
            <span
              key={i}
              className="wave-bar flex-1 rounded-full bg-accent/80"
              style={{ height: "100%", animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Shop: a product grid with prices and a cart with an item count. */
function ShopScreen() {
  return (
    <div className="flex h-full flex-col gap-3 p-3 sm:p-4">
      <div className="flex items-center justify-between">
        <Line className="h-2.5 w-20 bg-fg-subtle/40" />
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            className="size-5 text-fg-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" />
            <circle cx="9" cy="20" r="1.25" />
            <circle cx="17" cy="20" r="1.25" />
          </svg>
          <span className="absolute -top-1.5 -right-1.5 flex size-3.5 items-center justify-center rounded-full bg-accent font-mono text-[0.5rem] font-bold text-accent-ink">
            2
          </span>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-2 sm:gap-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-1.5 rounded-md border border-line bg-surface p-1.5"
          >
            <div
              className={cn(
                "flex-1 rounded-sm",
                i === 1
                  ? "bg-[linear-gradient(135deg,rgb(184_243_107/0.25),var(--color-surface-2))]"
                  : "bg-surface-2",
              )}
            />
            <div className="flex items-center justify-between">
              <Line className="h-1.5 w-1/2" />
              <Line className="h-1.5 w-1/5 bg-fg-subtle/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
