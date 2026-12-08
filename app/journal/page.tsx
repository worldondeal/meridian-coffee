import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getCategories, getPosts } from "@/lib/db";
import { fmtDate, readingTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Origin reports, brew guides and roastery notes from Meridian Coffee Roasters, Portland.",
};

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function JournalPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const categories = getCategories();
  const posts = getPosts({ publishedOnly: true, category });
  const active = category && categories.includes(category) ? category : undefined;

  return (
    <>
      <Nav />

      <main>
        <section className="border-b border-border py-14 md:py-20">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow text-primary">The journal</p>
              <h1 className="display mt-4 max-w-[20ch] text-[clamp(2.5rem,6vw,4.5rem)] text-foreground">
                Origins, recipes and
                <span className="text-primary italic"> honest notes.</span>
              </h1>
              <p className="mt-5 max-w-[56ch] text-[16.5px] leading-[1.8] text-muted-foreground">
                Everything we publish comes from the bench: what we bought, how
                we roasted it, and what the cupping table said.
              </p>
            </Reveal>

            {/* category filter */}
            <Reveal delay={0.1}>
              <nav className="mt-9 flex flex-wrap gap-2" aria-label="Filter by category">
                <Link
                  href="/journal"
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition duration-200 ${
                    !active
                      ? "border-foreground bg-foreground text-white"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/40"
                  }`}
                >
                  All
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c}
                    href={`/journal?category=${encodeURIComponent(c)}`}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition duration-200 ${
                      active === c
                        ? "border-foreground bg-foreground text-white"
                        : "border-border bg-card text-muted-foreground hover:border-foreground/40"
                    }`}
                  >
                    {c}
                  </Link>
                ))}
              </nav>
            </Reveal>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-x">
            {posts.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card px-8 py-16 text-center">
                <p className="display text-[24px] text-foreground">
                  Nothing here yet.
                </p>
                <p className="mt-2 text-[15px] text-muted-foreground">
                  No entries in this category — try another filter.
                </p>
                <Link
                  href="/journal"
                  className="mt-6 inline-block cursor-pointer rounded-full bg-foreground px-6 py-3 text-[13px] font-semibold text-white"
                >
                  Show all entries
                </Link>
              </div>
            ) : (
              <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((p, i) => (
                  <li key={p.id} className="h-full">
                    <Reveal delay={(i % 3) * 0.07} className="h-full">
                      <Link href={`/journal/${p.slug}`} className="block h-full cursor-pointer">
                        <article className="bento flex h-full flex-col overflow-hidden">
                          <div
                            className="flex h-40 items-end justify-between p-5"
                            style={{ background: p.cover_tone }}
                          >
                            <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
                              {p.category}
                            </span>
                            <span className="text-[12px] font-medium text-white/85">
                              {readingTime(p.body)} min
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <h2 className="display text-[22px] leading-snug text-foreground">
                              {p.title}
                            </h2>
                            <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
                              {p.excerpt}
                            </p>
                            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-[12.5px] text-muted-foreground">
                              <span>{p.author}</span>
                              <span>{fmtDate(p.created_at)}</span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
