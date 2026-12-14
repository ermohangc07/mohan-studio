import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MainNav } from "./main-nav";

/** Sticky site header: wordmark on the left, navigation and CTA on the right. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/70 backdrop-blur-md">
      <Container className="relative flex h-16 items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-medium tracking-tight"
        >
          Mohan G.C<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-8">
          <MainNav />
          <div className="hidden md:block">
            <ButtonLink href="/contact">Let&apos;s talk</ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
