export type NavItem = {
  href: string;
  label: string;
};

/** Main site navigation. Order here = order in the header. */
export const navItems: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/photography", label: "Photography" },
  { href: "/contact", label: "Contact" },
];
