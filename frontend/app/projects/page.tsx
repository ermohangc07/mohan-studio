import type { Metadata } from "next";
import { ContactCta } from "@/components/home/contact-cta";
import { ProjectCard } from "@/components/projects/project-card";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getProjects } from "@/lib/api";

// Refresh from the API at least hourly (admin edits refresh it immediately).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Mohan G.C.: an AI-based news anchoring system and an e-commerce web application, both built with Python and Django.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        index="02"
        label="Projects"
        title={
          <>
            Things I have built<span className="text-accent">.</span>
          </>
        }
        intro="Each project has a short case study: what it does, my role, the stack, and what I built."
      />
      <Section>
        <Reveal as="ul" stagger className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} frame={i + 1} headingLevel="h2" />
            </li>
          ))}
        </Reveal>
      </Section>
      <ContactCta index="03" />
    </>
  );
}
