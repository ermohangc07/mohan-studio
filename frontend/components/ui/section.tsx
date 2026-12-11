import { cn } from "@/lib/cn";
import { Container } from "./container";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

/** A page section with consistent vertical spacing and a centred container. */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 sm:py-40", className)}>
      <Container>{children}</Container>
    </section>
  );
}
