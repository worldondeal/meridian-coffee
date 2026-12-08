"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = { href: string; label: string; exact?: boolean };

const PRIMARY: NavLink[] = [
  { href: "/studio", label: "Dashboard", exact: true },
];

const CONTENT: NavLink[] = [
  { href: "/studio/post/new", label: "New entry" },
  { href: "/studio/coffee/new", label: "New coffee" },
];

export function StudioNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  const linkClass = (active: boolean) =>
    compact
      ? `shrink-0 whitespace-nowrap border-b-2 px-1 py-3 text-[13.5px] font-medium transition-colors ${
          active
            ? "border-violet-400 text-white"
            : "border-transparent text-white/55 hover:text-white"
        }`
      : `block rounded-md px-3 py-2 text-[14px] font-medium transition-colors ${
          active
            ? "bg-white/10 text-white"
            : "text-white/60 hover:bg-white/5 hover:text-white"
        }`;

  if (compact) {
    return (
      <nav aria-label="Studio sections" className="flex gap-5">
        {[...PRIMARY, ...CONTENT].map((l) => (
          <Link key={l.href} href={l.href} className={linkClass(isActive(l.href, l.exact))}>
            {l.label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav aria-label="Studio sections" className="grid gap-1 px-3">
      <p className="mb-1 px-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
        Overview
      </p>
      {PRIMARY.map((l) => (
        <Link key={l.href} href={l.href} className={linkClass(isActive(l.href, l.exact))}>
          {l.label}
        </Link>
      ))}

      <p className="mb-1 mt-5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
        Create
      </p>
      {CONTENT.map((l) => (
        <Link key={l.href} href={l.href} className={linkClass(isActive(l.href))}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
