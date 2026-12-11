import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MainNav } from "./main-nav";

/** Sticky site header: wordmark on the left, navigation on the right. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95">
      <Container className="relative flex h-16 items-center justify-between">
        <Link href="/" className="font-medium tracking-tight">
          Mohan G.C<span className="text-accent">.</span>
        </Link>
        <MainNav />
      </Container>
    </header>
  );
}
