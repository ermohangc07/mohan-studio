import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-150 ease-out-quint disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent/90",
  secondary:
    "border border-line-strong text-fg hover:border-fg-subtle hover:bg-surface",
  ghost: "text-fg-muted hover:text-fg",
};

function buttonClasses(variant: Variant, className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
};

/** A real <button>: for actions such as submitting a form. */
export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = React.ComponentPropsWithoutRef<typeof Link> & {
  variant?: Variant;
};

/** A link styled as a button: for navigation, e.g. "View projects". */
export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
