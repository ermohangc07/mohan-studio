import { cn } from "@/lib/cn";

/** A small mono pill for technologies and categories. */
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line px-3 py-1.5 font-mono text-[0.75rem] tracking-wide text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
