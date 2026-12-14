import "server-only";
import { photos as fallbackPhotos, type Photo } from "@/content/photos";
import { projects as fallbackProjects, type Project } from "@/content/projects";

/**
 * Server-side reads from the FastAPI backend.
 *
 * On Vercel, BACKEND_URL is injected by the service binding in vercel.json.
 * If it is missing (for example a plain `pnpm build` on your PC) or the API
 * is down, we fall back to the typed files in content/, so the site always
 * renders. Admin edits refresh pages through revalidatePath in the proxy.
 */
const REVALIDATE_SECONDS = 3600;

async function getJson<T>(path: string): Promise<T | null> {
  const base = process.env.BACKEND_URL;
  if (!base) return null;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type ApiProject = Omit<Project, "team" | "image"> & {
  team: string | null;
  image: string | null;
};

function toProject(p: ApiProject): Project {
  return {
    slug: p.slug,
    title: p.title,
    kind: p.kind,
    summary: p.summary,
    stack: p.stack,
    highlights: p.highlights,
    preview: p.preview,
    team: p.team ?? undefined,
    image: p.image ?? undefined,
  };
}

export async function getProjects(): Promise<Project[]> {
  const data = await getJson<ApiProject[]>("/v1/projects");
  // An empty database (before seeding) also falls back to the resume content.
  return data && data.length > 0 ? data.map(toProject) : fallbackProjects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}

export async function getPhotos(): Promise<Photo[]> {
  const data = await getJson<Photo[]>("/v1/photos");
  return data ?? fallbackPhotos;
}
