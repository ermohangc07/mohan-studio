import Image from "next/image";
import { Viewfinder } from "@/components/ui/viewfinder";
import { site } from "@/content/site";

/**
 * The hero's picture area, drawn like a camera screen. Until a real
 * portrait is set in content/site.ts it shows a monogram; when
 * site.portrait is set, that photo replaces the monogram.
 */
export function PortraitSlot() {
  return (
    <Viewfinder className="aspect-[4/5] w-full p-3">
      <div className="relative h-full overflow-hidden rounded-image border border-line bg-surface">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 420px, 90vw"
            className="object-cover"
          />
        ) : (
          <div aria-hidden className="absolute inset-0">
            {/* Soft light from the top, like a window in a studio */}
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgb(255_255_255/0.05),transparent_70%)]" />

            {/* Rule-of-thirds grid */}
            <div className="absolute inset-y-0 left-1/3 w-px bg-line" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-line" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-line" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-line" />

            {/* Monogram */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-[clamp(4rem,10vw,7rem)] leading-none font-medium tracking-tighter text-fg/90">
                MG
              </span>
            </div>

            {/* Autofocus square that pulses gently */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="focus-pulse size-40 border border-accent/70 sm:size-48" />
            </div>

            {/* HUD labels */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-label text-fg-subtle uppercase">
              <div className="flex justify-between">
                <span>
                  <span className="text-accent">●</span> AF-C
                </span>
                <span>4:5</span>
              </div>
              <div className="flex justify-between">
                <span>KTM</span>
                <span>ISO 200</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Viewfinder>
  );
}
