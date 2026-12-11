"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FocusEvent, useEffect, useRef, useState } from "react";
import { navItems } from "@/content/navigation";
import { cn } from "@/lib/cn";

/** Main navigation: inline links on desktop, a toggle menu on mobile. */
export function MainNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the page changes (for example the browser Back
  // button). We remember the last pathname and compare during render,
  // which React recommends instead of calling setState inside useEffect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // While the mobile menu is open, the Escape key closes it and returns
  // keyboard focus to the Menu button.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  // Close the menu when keyboard focus moves outside the <nav>.
  // relatedTarget is the element receiving focus (null if none).
  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  }

  return (
    <nav aria-label="Main" onBlur={handleBlur}>
      {/* Desktop: visible from the md breakpoint (768px) up */}
      <ul className="hidden items-center gap-8 md:flex">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center text-sm transition-colors duration-150 ease-out-quint hover:text-fg",
                isActive(item.href)
                  ? "text-fg underline decoration-accent decoration-2 underline-offset-8"
                  : "text-fg-muted",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile: a real button that shows and hides the menu panel */}
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm font-medium md:hidden"
      >
        Menu
      </button>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b border-line bg-canvas md:hidden"
      >
        <ul className="flex flex-col px-5 py-4 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block py-3 text-h3",
                  isActive(item.href)
                    ? "text-accent underline decoration-accent decoration-2 underline-offset-8"
                    : "text-fg",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
