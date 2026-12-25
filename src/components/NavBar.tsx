import Link from "next/link";
import { profile } from "@/content/profile";

const links = [
  { href: "/#journey", label: "Journey" },
  { href: "/#skills", label: "Skills" },
  { href: "/#resume", label: "Résumé" },
  { href: "/#contact", label: "Contact" },
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <Link href="/" className="font-semibold tracking-tight whitespace-nowrap">
          {profile.name}
        </Link>
        <ul className="flex items-center text-sm text-muted sm:gap-2">
          {links.map((l) => (
            <li key={l.href} className={l.label === "Skills" ? "hidden sm:block" : undefined}>
              <Link href={l.href} className="rounded-md px-1.5 py-1.5 whitespace-nowrap hover:bg-accent-soft hover:text-accent sm:px-2">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
