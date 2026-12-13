import type { Metadata } from "next";
import { ContactCta } from "@/components/home/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Viewfinder } from "@/components/ui/viewfinder";

export const metadata: Metadata = {
  title: "Photography",
  description:
    "Photography by Mohan G.C., trained in photography and videography at Idea Media Training Nepal. Gallery in preparation.",
  alternates: { canonical: "/photography" },
};

// Empty frames stand in for the gallery until real photos are added
// (docs/PROJECT_REQUIREMENTS.md, decision D7). Each frame is decorative.
const frames = ["01", "02", "03", "04", "05", "06"];

export default function PhotographyPage() {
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
        intro="I trained in photography and videography at Idea Media Training Nepal. I am selecting and editing my best work for this gallery; it will appear here soon."
      />
      <Section>
        <ul aria-hidden className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {frames.map((frame, i) => (
            <li key={frame}>
              <Viewfinder
                className={i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/2]"}
              >
                <div className="flex h-full items-end justify-between p-4 font-mono text-label text-fg-subtle/70 uppercase">
                  <span>
                    <span className="text-accent/70">FR</span> {frame}
                  </span>
                  <span>Soon</span>
                </div>
              </Viewfinder>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCta index="04" />
    </>
  );
}
