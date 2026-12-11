import { cn } from "@/lib/cn";

type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
  className?: string;
};

/** Small mono label above a section title, e.g. "01 — Projects". */
export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-mono text-label uppercase text-fg-subtle",
        className,
      )}
    >
      <span className="text-accent">{index}</span> — {children}
    </p>
  );
}
