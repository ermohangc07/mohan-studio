import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Viewfinder } from "@/components/ui/viewfinder";

export default function NotFound() {
  return (
    <Container className="flex flex-1 items-center py-24">
      <Viewfinder className="w-full px-6 py-16 sm:px-12 sm:py-24">
        <p className="font-mono text-label text-fg-subtle uppercase">
          <span className="text-accent">404</span> — Out of frame
        </p>
        <h1 className="mt-6 text-h1">This page is not in the shot.</h1>
        <p className="mt-6 max-w-[52ch] text-lead text-fg-muted">
          The link may be old, or the address may have a typo.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            See projects
          </ButtonLink>
        </div>
      </Viewfinder>
    </Container>
  );
}
