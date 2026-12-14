import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { KathmanduTime } from "./kathmandu-time";
import { PortraitSlot } from "./portrait-slot";

const roles = [
  "Computer Engineer",
  "Python & Django developer",
  "Coding & robotics instructor",
  "Photographer",
];

/** Home hero: name, roles, one honest sentence, two clear next steps. */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* The one soft vignette the design system allows behind the hero. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_0%,rgb(184_243_107/0.07),transparent_70%)]"
      />
      <Container className="relative pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="hero-rise inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 px-4 py-2 font-mono text-label text-fg-muted uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to internships · {site.location}
            </p>

            <h1 className="hero-rise mt-8 text-display [animation-delay:80ms]">
              Mohan G.C<span className="text-accent">.</span>
            </h1>
            <ul className="hero-rise mt-6 flex flex-wrap gap-x-3 gap-y-1 text-lead text-fg-muted [animation-delay:120ms]">
              {roles.map((role, i) => (
                <li key={role} className="flex items-center gap-3">
                  {i > 0 ? (
                    <span aria-hidden className="text-line-strong">
                      /
                    </span>
                  ) : null}
                  {role}
                </li>
              ))}
            </ul>

            <p className="hero-rise mt-8 max-w-[54ch] text-lead text-fg [animation-delay:160ms]">
              I build web applications with Python and Django, teach Grade 8
              and 9 students to code and build robots, and I am now learning
              networking to grow into a network engineer.
            </p>

            <div className="hero-rise mt-10 flex flex-wrap gap-3 [animation-delay:200ms]">
              <ButtonLink href="/projects">
                View projects <ArrowRightIcon />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </div>
          </div>

          <div className="hero-rise mx-auto w-full max-w-sm [animation-delay:240ms] sm:max-w-md lg:col-span-5 lg:max-w-none">
            <PortraitSlot />
          </div>
        </div>

        <dl className="hero-rise mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6 font-mono text-label text-fg-subtle uppercase [animation-delay:280ms] sm:grid-cols-4">
          <div>
            <dt>Based in</dt>
            <dd className="mt-1 text-fg">Kathmandu</dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd className="mt-1 text-fg">
              <KathmanduTime />
            </dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd className="mt-1 text-fg">B.E. Computer</dd>
          </div>
          <div>
            <dt>Now learning</dt>
            <dd className="mt-1 text-fg">Networking</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
