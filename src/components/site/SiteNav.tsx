import Link from "next/link";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#awards", label: "Awards" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const SiteNav = () => (
  <nav className="site-nav" aria-label="Main">
    {LINKS.map(({ href, label }) => (
      <Link key={href} href={href}>
        {label}
      </Link>
    ))}
  </nav>
);

export default SiteNav;
