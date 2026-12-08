"use client";

import { useActionState } from "react";
import Link from "next/link";
import { subscribe } from "@/app/studio/actions";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All roasts", href: "/roasts" },
      { label: "House blend", href: "/roasts" },
      { label: "Decaf", href: "/roasts" },
      { label: "Subscriptions", href: "/#subscribe" },
    ],
  },
  {
    title: "Read",
    links: [
      { label: "Journal", href: "/journal" },
      { label: "Origins", href: "/journal?category=Origins" },
      { label: "Brew guides", href: "/journal?category=Brew%20Guides" },
      { label: "Roastery notes", href: "/journal?category=Roastery" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we roast", href: "/#craft" },
      { label: "Wholesale", href: "/#wholesale" },
      { label: "Studio (CMS)", href: "/studio" },
      { label: "Contact", href: "mailto:hello@meridian.coffee" },
    ],
  },
];

export default function Footer() {
  const [state, formAction, pending] = useActionState(subscribe, {
    ok: false,
    message: "",
  });

  return (
    <footer className="border-t border-border bg-background pt-16 pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div id="subscribe" className="scroll-mt-24">
            <p className="font-display text-[19px] font-600 tracking-[-0.02em]">
              Meridian Coffee Roasters
            </p>
            <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-muted-foreground">
              1420 SE Ankeny St, Portland, OR · roasting Monday &amp; Wednesday
              since 2019.
            </p>

            <form action={formAction} className="mt-7 max-w-[420px]">
              <label
                htmlFor="newsletter-email"
                className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                The Monday letter — origins, recipes, roast drops
              </label>
              <div className="mt-3 flex gap-2">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-border bg-card px-4 py-2.5 text-[14.5px] text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={pending}
                  className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-[12.5px] font-semibold text-accent-foreground transition duration-200 hover:opacity-90 disabled:opacity-60"
                >
                  {pending ? "Joining…" : "Join"}
                </button>
              </div>
              <p
                aria-live="polite"
                className="mt-2 min-h-5 text-[13px] text-primary"
              >
                {state.message}
              </p>
            </form>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="cursor-pointer text-[14.5px] text-muted-foreground transition-colors duration-200 hover:text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-[13px] text-muted-foreground md:flex-row">
          <p>© 2026 Meridian Coffee Roasters — Portland, Oregon</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer transition-colors hover:text-primary"
            >
              Instagram
            </a>
            <Link href="/journal" className="cursor-pointer transition-colors hover:text-primary">
              Journal
            </Link>
            <Link href="/studio" className="cursor-pointer transition-colors hover:text-primary">
              Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
