import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { Spotlight } from "@/components/ui/spotlight";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/projects";
import { ProjectPreview } from "./project-preview";

/**
 * A project summary styled like a frame on a contact sheet. The whole card
 * is one link; its accessible name is the project title.
 */
export function ProjectCard({
  project,
  frame,
  headingLevel: Heading = "h3",
}: {
  project: Project;
  frame: number;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Spotlight className="h-full transition-transform duration-300 ease-out-quint motion-safe:hover:-translate-y-1">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] transition-colors duration-300 ease-out-quint hover:border-fg-subtle/60 sm:p-5"
      >
        <ProjectPreview project={project} />
        <div className="flex flex-1 flex-col px-2 pt-6 pb-2 sm:px-3">
          <div className="flex items-center justify-between font-mono text-label text-fg-subtle uppercase">
            <span>
              <span className="text-accent">
                FR {String(frame).padStart(2, "0")}
              </span>{" "}
              · {project.kind}
            </span>
            <ArrowUpRightIcon className="size-5 text-fg-subtle transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </div>
          <Heading className="mt-4 text-h3 text-fg">{project.title}</Heading>
          <p className="mt-3 text-[0.9375rem]/relaxed text-fg-muted">
            {project.summary}
          </p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </Spotlight>
  );
}
