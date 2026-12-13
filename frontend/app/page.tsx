import Link from "next/link";
import { SkillsGrid } from "@/components/about/skills-grid";
import { Timeline } from "@/components/about/timeline";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { ArrowRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { Viewfinder } from "@/components/ui/viewfinder";
import { timeline } from "@/content/experience";
import { projects } from "@/content/projects";

function SectionHead({
  index,
  label,
  title,
  link,
}: {
  index: string;
  label: string;
  title: string;
  link?: { href: string; text: string };
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 className="mt-6 max-w-2xl text-h2">{title}</h2>
      </div>
      {link ? (
        <Link
          href={link.href}
          className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
        >
          {link.text}
          <ArrowRightIcon className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section>
        <SectionHead
          index="01"
          label="Selected projects"
          title="Two Django applications, from database to interface."
          link={{ href: "/projects", text: "All projects" }}
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} frame={i + 1} />
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-line">
        <SectionHead
          index="02"
          label="Skills"
          title="Grouped by evidence, not by percentage bars."
          link={{ href: "/about#skills", text: "More about me" }}
        />
        <div className="mt-12">
          <SkillsGrid />
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHead
          index="03"
          label="Experience & education"
          title="Teaching in the classroom, learning in the lab."
          link={{ href: "/about#journey", text: "Full timeline" }}
        />
        <div className="mt-12">
          <Timeline items={timeline.slice(0, 3)} showDetails={false} />
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="04">Photography</SectionLabel>
            <h2 className="mt-6 text-h2">
              The same eye for detail, behind a camera.
            </h2>
            <p className="mt-6 max-w-[52ch] text-fg-muted">
              I trained in photography and videography at Idea Media Training
              Nepal. A curated gallery of my own work is being prepared.
            </p>
            <Link
              href="/photography"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
            >
              Visit the gallery page
              <ArrowRightIcon className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          </div>
          <Viewfinder className="aspect-[3/2] lg:col-span-6">
            <div
              aria-hidden
              className="flex h-full flex-col justify-between p-6 font-mono text-label text-fg-subtle uppercase">
              <div className="flex justify-between">
                <span>
                  <span className="text-accent">●</span> AF
                </span>
                <span>3:2</span>
              </div>
              <div className="mx-auto size-8 border border-fg-subtle/40" />
              <div className="flex justify-between">
                <span>Kathmandu</span>
                <span>Gallery soon</span>
              </div>
            </div>
          </Viewfinder>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
