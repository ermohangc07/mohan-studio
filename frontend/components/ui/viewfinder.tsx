import { cn } from "@/lib/cn";

/**
 * Camera-viewfinder corner marks drawn around its children. This is the
 * site's signature motif: it ties the engineering work to the photography.
 * Purely decorative, so the marks are hidden from screen readers.
 */
export function Viewfinder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const corner = "pointer-events-none absolute size-4 border-fg-subtle/70";
  return (
    <div className={cn("relative", className)}>
      <span aria-hidden className={cn(corner, "top-0 left-0 border-t border-l")} />
      <span aria-hidden className={cn(corner, "top-0 right-0 border-t border-r")} />
      <span aria-hidden className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span aria-hidden className={cn(corner, "right-0 bottom-0 border-r border-b")} />
      {children}
    </div>
  );
}
