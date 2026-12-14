import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Reveal } from "./reveal";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * A page section with consistent vertical spacing and a centred container.
 * Its content fades in the first time it scrolls into view.
 */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <Container>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
