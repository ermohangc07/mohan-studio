import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta } from "@/components/home/contact-cta";
import { FilmStrip } from "@/components/photography/film-strip";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getPhotos } from "@/lib/api";

// Refresh from the API at least hourly (admin edits refresh it immediately).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Photography",
  description:
    "Photography by Mohan G.C., trained in photography and videography at Idea Media Training Nepal. Gallery in preparation.",
  alternates: { canonical: "/photography" },
};

export default async function PhotographyPage() {
  const photos = await getPhotos();
  return (
    <>
      <PageHeader
        index="03"
        label="Photography"
        title={
          <>
            Seeing in frames<span className="text-accent">.</span>
          </>
        }
        intro={
          photos.length > 0
            ? "I trained in photography and videography at Idea Media Training Nepal. These are some of my own photographs."
            : "I trained in photography and videography at Idea Media Training Nepal. I am selecting and editing my best work for this gallery; it will appear here soon."
        }
      />
      <Section>
        {photos.length > 0 ? (
          // Masonry: CSS columns let photos of any shape sit together.
          <ul className="columns-1 gap-4 sm:columns-2 sm:gap-6 lg:columns-3">
            {photos.map((photo) => (
              <li key={photo.src} className="mb-4 break-inside-avoid sm:mb-6">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full rounded-image border border-line"
                />
              </li>
            ))}
          </ul>
        ) : (
          // Until real photos are added (decision D7), show contact sheets.
          <div className="space-y-12">
            <FilmStrip />
            <FilmStrip start={7} caption="Selecting and editing" />
          </div>
        )}
      </Section>
      <ContactCta index="04" />
    </>
  );
}
