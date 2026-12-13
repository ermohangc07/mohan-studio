import { Container } from "./container";
import { SectionLabel } from "./section-label";

type PageHeaderProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
};

/** The top of every inner page: label, the page's single <h1>, intro. */
export function PageHeader({ index, label, title, intro }: PageHeaderProps) {
  return (
    <header className="border-b border-line pt-20 pb-16 sm:pt-28 sm:pb-20">
      <Container>
        <SectionLabel index={index}>{label}</SectionLabel>
        <h1 className="mt-6 max-w-4xl text-h1">{title}</h1>
        {intro ? (
          <p className="mt-6 max-w-[62ch] text-lead text-fg-muted">{intro}</p>
        ) : null}
      </Container>
    </header>
  );
}
