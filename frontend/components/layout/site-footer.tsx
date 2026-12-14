import Link from "next/link";
import { GitHubIcon, MailIcon } from "@/components/icons";
import { Container } from "@/components/ui/container";
import { navItems } from "@/content/navigation";
import { site } from "@/content/site";

/** Site footer: wordmark, page links, contact links, copyright. */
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
        </div>

        <nav aria-label="Footer" className="sm:col-span-3">
          <p className="font-mono text-label text-fg-subtle uppercase">Pages</p>
          <ul className="mt-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-8 items-center text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
                >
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
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-8 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
              >
                <MailIcon /> Email
              </a>
            </li>
            <li>
              <a
                href={site.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-8 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
              >
                <GitHubIcon /> GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>
      {/* Very large outlined domain name: decorative, the text is above. */}
      <div aria-hidden className="overflow-hidden">
        <Container>
          <p className="text-outline -mb-[0.18em] text-[clamp(2rem,10.4vw,9rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap select-none">
            mohangc.com.np
          </p>
        </Container>
      </div>
      <Container className="flex flex-col gap-2 border-t border-line py-6 font-mono text-label text-fg-subtle uppercase sm:flex-row sm:justify-between">
        <p>© {year} {site.name}</p>
        <p>Built with Next.js · Kathmandu</p>
      </Container>
    </footer>
  );
}
