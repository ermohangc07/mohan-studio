/**
 * Join CSS class names, skipping empty values.
 * cn("a", isActive && "b", undefined) → "a b" (or "a" when isActive is false)
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
