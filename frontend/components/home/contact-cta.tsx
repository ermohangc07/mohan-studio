import { ArrowUpRightIcon, MailIcon } from "@/components/icons";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { site } from "@/content/site";

/** Closing call to action used on Home and inner pages. */
export function ContactCta({ index = "05" }: { index?: string }) {
  return (
    <section className="border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
        <SectionLabel index={index}>Contact</SectionLabel>
        <h2 className="mt-6 max-w-3xl text-h1">
          Have an internship, a project or a question
          <span className="text-accent">?</span>
        </h2>
        <p className="mt-6 max-w-[58ch] text-lead text-fg-muted">
          I am looking for an internship in networking or software. Email is
          the quickest way to reach me.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex min-h-11 items-center gap-3 text-h3 text-fg underline decoration-line-strong decoration-1 underline-offset-8 transition-colors duration-150 ease-out-quint hover:decoration-accent"
          >
            <MailIcon className="size-5 text-accent" />
            {site.email}
          </a>
          <span aria-hidden className="hidden text-line-strong sm:inline">
            /
          </span>
          <a
            href={site.github.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-fg-muted transition-colors duration-150 ease-out-quint hover:text-fg"
          >
            GitHub <ArrowUpRightIcon />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
