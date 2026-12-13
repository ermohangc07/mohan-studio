import type { Metadata } from "next";
import { SkillsGrid } from "@/components/about/skills-grid";
import { Timeline } from "@/components/about/timeline";
import { ContactCta } from "@/components/home/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mohan G.C.: Computer Engineering at IOE, coding and robotics instructor in Kathmandu, Python and Django developer, learning networking.",
  alternates: { canonical: "/about" },
};

const facts = [
  { label: "Degree", value: "B.E. Computer Engineering, IOE" },
  { label: "Status", value: "Course completed, result awaited" },
  { label: "Teaching", value: "Python and robotics, Grade 8–9" },
  { label: "Languages", value: site.languages.join(", ") },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="About"
        title={
          <>
            Engineer, teacher, and always a student
            <span className="text-accent">.</span>
          </>
        }
        intro="I am a Computer Engineering student from Kathmandu (course completed, result awaited) with a solid base in Python. I want to start my career in networking and cloud infrastructure, and I am looking for an internship where I can learn real-world network operations."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-lead text-fg-muted lg:col-span-7">
            <p>
              I studied Computer Engineering at National College of
              Engineering (IOE), Talchikhel. For my final year project I worked
              in a team of four on an AI-based news anchoring system, where I
              led the backend and frontend development in Django.
            </p>
            <p>
              Alongside that I teach. As a part-time coding and robotics
              instructor at Bright Future SS/College, I teach Python and
              robotics to Grade 8 and 9 students through project-based lessons,
              and help them debug and solve problems on their own.
            </p>
            <p>
              Now I am learning networking: the OSI and TCP/IP models, IP
              addressing, and the basics of routing and switching. When I am
              not at a keyboard, I am usually behind a camera.
            </p>
          </div>
          <dl className="h-fit divide-y divide-line rounded-card border border-line bg-surface lg:col-span-5">
            {facts.map((fact) => (
              <div key={fact.label} className="px-6 py-5">
                <dt className="font-mono text-label text-fg-subtle uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="skills" className="border-t border-line">
        <SectionLabel index="02">Skills</SectionLabel>
        <h2 className="mt-6 max-w-2xl text-h2">What I have used, studied, and am learning.</h2>
        <div className="mt-12">
          <SkillsGrid />
        </div>
      </Section>

      <Section id="journey" className="border-t border-line">
        <SectionLabel index="03">Journey</SectionLabel>
        <h2 className="mt-6 max-w-2xl text-h2">Work, education and training.</h2>
        <div className="mt-12">
          <Timeline />
        </div>
      </Section>

      <ContactCta index="04" />
    </>
  );
}
