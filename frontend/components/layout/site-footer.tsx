import Link from "next/link";
import { KathmanduTime } from "@/components/home/kathmandu-time";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { FooterTerrain } from "@/components/layout/footer-terrain";
import { Container } from "@/components/ui/container";
import { navItems } from "@/content/navigation";
import { site } from "@/content/site";

const linkClass =
  "inline-flex min-h-8 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg";

const socialLinks = [
  { href: site.github.url, label: "GitHub", Icon: GitHubIcon },
  { href: site.linkedin.url, label: "LinkedIn", Icon: LinkedInIcon },
];

/**
 * Site footer: wordmark and status, page links, contact links, a 3D terrain
 * band behind the domain name, and a bottom bar with local time.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <Link href="/" className="text-h3 font-medium tracking-tight">
            Mohan G.C<span className="text-accent">.</span>
          </Link>
          <p className="mt-3 max-w-[40ch] text-sm text-fg-muted">
            Computer Engineer in {site.location}. Building with Python,
            teaching code, learning networking.
          </p>
          {site.availableForWork && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-label text-fg-muted uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Available for work
            </p>
          )}
        </div>

        <nav aria-label="Footer" className="sm:col-span-3">
          <p className="font-mono text-label text-fg-subtle uppercase">Pages</p>
          <ul className="mt-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-3">
          <p className="font-mono text-label text-fg-subtle uppercase">Elsewhere</p>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                <MailIcon /> Email
              </a>
            </li>
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className={`group ${linkClass}`}>
                  <Icon /> {label}
                  <ArrowUpRightIcon className="size-3 text-fg-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* 3D terrain behind the outlined domain name: decorative, the text is above. */}
      <div
        aria-hidden
        className="relative h-[clamp(15rem,34vw,26rem)] overflow-hidden mask-[linear-gradient(to_bottom,transparent,black_30%)]"
      >
        <FooterTerrain />
        <Container className="absolute inset-x-0 bottom-0">
          <p className="text-outline relative -mb-[0.18em] text-[clamp(2rem,10.4vw,9rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap select-none">
            mohangc.com.np
          </p>
        </Container>
      </div>

      <Container className="flex flex-col gap-3 border-t border-line py-6 font-mono text-label text-fg-subtle uppercase sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <p>
          Kathmandu · <KathmanduTime />
        </p>
        <a
          href="#main-content"
          className="inline-flex min-h-8 items-center gap-2 transition-colors duration-150 hover:text-fg"
        >
          Back to top <ArrowUpIcon className="size-3.5" />
        </a>
      </Container>
    </footer>
  );
}
