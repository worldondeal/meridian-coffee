"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { href: "/roasts", label: "Roasts" },
  { href: "/journal", label: "Journal" },
  { href: "/#craft", label: "How we roast" },
  { href: "/studio", label: "Studio" },
];

export default function Nav({ announcement }: { announcement?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* announcement */}
      {announcement && (
        <div className="bg-deep px-4 py-2 text-center text-[12.5px] tracking-[0.01em] text-[#ffe9c7]">
          {announcement}
        </div>
      )}

      <header className="sticky top-0 z-50">
        <div
          className={`transition-all duration-200 ${
            scrolled
              ? "border-b border-border bg-background/90 backdrop-blur-md"
              : "border-b border-transparent bg-background"
          }`}
        >
          <div className="container-x flex h-16 items-center justify-between gap-6">
            <Link href="/" className="group flex items-center gap-2.5" aria-label="Meridian — home">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#92400e" strokeWidth="2" />
                <path d="M2 12h20M12 2c3 3.2 3 16.8 0 20M12 2c-3 3.2-3 16.8 0 20" fill="none" stroke="#92400e" strokeWidth="1.4" />
              </svg>
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                Meridian
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:inline">
                Coffee Roasters
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
              {LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`cursor-pointer text-[13.5px] font-medium transition-colors duration-200 ${
                      active ? "text-primary" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/#subscribe"
                className="hidden cursor-pointer rounded-full bg-foreground px-5 py-2.5 text-[12.5px] font-semibold text-white transition duration-200 hover:bg-primary sm:inline-block"
              >
                Subscribe
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="cursor-pointer rounded-full border border-border p-2 text-foreground md:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  ) : (
                    <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-0 -z-10 min-h-dvh bg-background px-6 pt-24 md:hidden"
            >
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.08 }}
                >
                  <Link
                    href={l.href}
                    className="block cursor-pointer border-b border-border py-5 font-display text-3xl font-medium text-foreground"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/#subscribe"
                className="mt-8 block cursor-pointer rounded-full bg-foreground px-6 py-4 text-center text-[13px] font-semibold text-white"
              >
                Subscribe to the letter
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
