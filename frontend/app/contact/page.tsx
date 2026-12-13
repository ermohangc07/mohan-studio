import type { Metadata } from "next";
import { ArrowUpRightIcon, GitHubIcon, MailIcon } from "@/components/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mohan G.C. about internships in networking or software, projects, or teaching.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Best for internships, projects and questions.",
    Icon: MailIcon,
    external: false,
  },
  {
    label: "GitHub",
    value: `@${site.github.handle}`,
    href: site.github.url,
    note: "Code and this website's source.",
    Icon: GitHubIcon,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="04"
        label="Contact"
        title={
          <>
            Let&apos;s talk<span className="text-accent">.</span>
          </>
        }
        intro="I am looking for an internship to learn real-world network operations, and I am happy to talk about software projects or teaching too. I reply from Kathmandu (NPT, UTC+5:45)."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {channels.map(({ label, value, href, note, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] transition-colors duration-300 ease-out-quint hover:border-line-strong hover:bg-surface-2 sm:p-8"
              >
                <span className="flex items-center justify-between font-mono text-label text-fg-subtle uppercase">
                  <span className="flex items-center gap-2">
                    <Icon className="text-accent" /> {label}
                  </span>
                  <ArrowUpRightIcon className="size-5 transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
                <span className="mt-12 text-h3 break-all text-fg">{value}</span>
                <span className="mt-2 text-fg-muted">{note}</span>
                {external ? (
                  <span className="sr-only">(opens in a new tab)</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[60ch] text-sm text-fg-subtle">
          A contact form with spam protection is on the way. Until then, email
          reaches me directly.
        </p>
      </Section>
    </>
  );
}
