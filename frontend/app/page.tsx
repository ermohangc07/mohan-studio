import { Button, ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";

export default function HomePage() {
  return (
    <>
      <Section>
        <SectionLabel index="00">Components</SectionLabel>
        <h1 className="mt-6 text-display">
          Mohan <span className="text-accent">Studio</span>
        </h1>
        <p className="mt-6 max-w-[68ch] text-lead text-fg-muted">
          Reusable building blocks: Container, Section, SectionLabel and
          Button.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#buttons">Primary link</ButtonLink>
          <ButtonLink href="#buttons" variant="secondary">
            Secondary link
          </ButtonLink>
          <Button variant="ghost">Ghost button</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>
      <Section id="buttons" className="border-t border-line">
        <SectionLabel index="01">Second section</SectionLabel>
        <h2 className="mt-6 text-h2">Sections stack with consistent spacing</h2>
      </Section>
    </>
  );
}
