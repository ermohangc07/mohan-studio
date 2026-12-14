import Link from "next/link";
import { SkillsGrid } from "@/components/about/skills-grid";
import { Timeline } from "@/components/about/timeline";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { WhatIDo } from "@/components/home/what-i-do";
import { FilmStrip } from "@/components/photography/film-strip";
import { ArrowRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { timeline } from "@/content/experience";
import { getProjects } from "@/lib/api";

// Refresh from the API at least hourly (admin edits refresh it immediately).
export const revalidate = 3600;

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

export default async function HomePage() {
  const projects = await getProjects();
  return (
    <>
      <Hero />

      <Section>
        <SectionHead
          index="01"
          label="What I do"
          title="Build, teach, learn, and see."
          link={{ href: "/about", text: "About me" }}
        />
        <div className="mt-12">
          <WhatIDo />
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHead
          index="02"
          label="Selected projects"
          title="Two Django applications, from database to interface."
          link={{ href: "/projects", text: "All projects" }}
        />
        <Reveal as="ul" stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} frame={i + 1} />
            </li>
          ))}
        </Reveal>
      </Section>

      <Section className="border-t border-line">
        <SectionHead
          index="03"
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
          index="04"
          label="Experience & education"
          title="Teaching in the classroom, learning in the lab."
          link={{ href: "/about#journey", text: "Full timeline" }}
        />
        <div className="mt-12">
          <Timeline items={timeline.slice(0, 3)} showDetails={false} />
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHead
          index="05"
          label="Photography"
          title="The same eye for detail, behind a camera."
          link={{ href: "/photography", text: "Visit the gallery page" }}
        />
        <p className="mt-6 max-w-[56ch] text-fg-muted">
          I trained in photography and videography at Idea Media Training
          Nepal. A curated gallery of my own work is being prepared.
        </p>
        <div className="mt-12">
          <FilmStrip />
        </div>
      </Section>

      <ContactCta index="06" />
    </>
  );
}
