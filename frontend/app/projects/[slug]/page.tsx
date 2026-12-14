import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/contact-cta";
import { ArrowRightIcon } from "@/components/icons";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Viewfinder } from "@/components/ui/viewfinder";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import { getProject, getProjects } from "@/lib/api";

// Refresh from the API at least hourly (admin edits refresh it immediately).
export const revalidate = 3600;

// Pre-build known projects; new ones added in the admin panel are built on
// first visit. Unknown slugs still 404.
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: "Type", value: project.kind },
    { label: "Team", value: project.team ?? "Individual" },
  ];

  return (
    <>
      <article>
        <header className="border-b border-line pt-20 pb-16 sm:pt-28 sm:pb-20">
          <Container>
            <nav aria-label="Breadcrumb">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center font-mono text-label text-fg-subtle uppercase transition-colors hover:text-fg"
              >
                ← All projects
              </Link>
            </nav>
            <h1 className="mt-6 max-w-4xl text-h1">{project.title}</h1>
            <p className="mt-6 max-w-[62ch] text-lead text-fg-muted">
              {project.summary}
            </p>
            <Viewfinder className="mt-12 p-3 sm:mt-16 sm:p-5">
              <ProjectPreview project={project} size="hero" priority />
            </Viewfinder>
          </Container>
        </header>

        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <dl className="divide-y divide-line rounded-card border border-line bg-surface">
              {meta.map((item) => (
                <div key={item.label} className="px-6 py-5">
                  <dt className="font-mono text-label text-fg-subtle uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-fg">{item.value}</dd>
                </div>
              ))}
              <div className="px-6 py-5">
                <dt className="font-mono text-label text-fg-subtle uppercase">
                  Stack
                </dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Tag className="text-fg">{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="lg:col-span-8">
            <SectionLabel index="01">What I built</SectionLabel>
            <ol className="mt-8 border-t border-line">
              {project.highlights.map((highlight, i) => (
                <li
                  key={highlight}
                  className="flex gap-6 border-b border-line py-5 text-lead"
                >
                  <span className="pt-1 font-mono text-label text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {highlight}
                </li>
              ))}
            </ol>

            {next && next.slug !== project.slug ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group mt-16 flex items-center justify-between gap-6 rounded-card border border-line p-6 transition-colors duration-300 ease-out-quint hover:border-line-strong hover:bg-surface"
              >
                <span>
                  <span className="block font-mono text-label text-fg-subtle uppercase">
                    Next project
                  </span>
                  <span className="mt-2 block text-h3">{next.title}</span>
                </span>
                <ArrowRightIcon className="size-5 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            ) : null}
          </div>
        </Container>
      </article>
      <ContactCta index="02" />
    </>
  );
}
