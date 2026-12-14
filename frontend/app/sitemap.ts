import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/api";
import { site } from "@/content/site";

// Refresh from the API at least hourly (admin edits refresh it immediately).
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages = ["", "/about", "/projects", "/photography", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}
