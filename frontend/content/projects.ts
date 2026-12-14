/** A project shown on the Home and Projects pages, with its own case study. */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  team?: string;
  highlights: string[];
  /** Which drawn preview to show until a real screenshot exists. */
  preview: "news" | "shop";
  /** Optional screenshot in public/, e.g. "/images/projects/shop.png". */
  image?: string;
};

/** Source: resume, "Projects" section. Order = display order. */
export const projects: Project[] = [
  {
    slug: "ai-news-anchoring-system",
    title: "AI-Based News Anchoring System",
    kind: "Final Year Project",
    summary:
      "A Django platform that manages news content through REST APIs and uses machine learning models to process news automatically.",
    stack: ["Python", "Django", "REST APIs", "Machine Learning"],
    team: "Team of 4",
    preview: "news",
    highlights: [
      "Led backend and frontend development.",
      "Built a Django architecture with REST APIs for content management.",
      "Integrated machine learning models for automated news processing.",
      "Wrote the technical documentation submitted to IOE.",
    ],
  },
  {
    slug: "e-commerce-web-application",
    title: "E-Commerce Web Application",
    kind: "Minor Project",
    summary:
      "A full-stack online store with accounts, a product catalogue, a shopping cart and order tracking for the admin.",
    stack: ["Python", "Django", "Bootstrap"],
    preview: "shop",
    highlights: [
      "User authentication: sign up, log in and log out.",
      "Product catalogue with full create, read, update and delete (CRUD).",
      "Shopping cart.",
      "Admin order tracking.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
