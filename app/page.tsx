import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getCoffees, getPosts, getSetting } from "@/lib/db";
import { fmtDate, readingTime } from "@/lib/format";

export const dynamic = "force-dynamic";

const FEATURES = [
  {
    span: "lg:col-span-2 lg:row-span-2",
    dark: true,
    title: "Roast days:\nMonday & Wednesday",
    body: "Two uninterrupted days a week. Every bag rests at least eighteen hours before it ships — freshness is not the same as speed.",
    meta: "No Friday roasts since 2025",
  },
  {
    span: "",
    title: "Altitude on every bag",
    body: "Lot number, farm altitude and roast date printed on the label — no lot numbers hidden behind blend names.",
    meta: "1,650–1,950 m",
  },
  {
    span: "",
    title: "Cupped before we buy",
    body: "Two days at the table, eighteen lots, only three make the cut.",
    meta: "Score 85+",
  },
  {
    span: "lg:col-span-2",
    title: "Free shipping over $45",
    body: "Ships within 24 hours of the roast-rest window. Subscribers skip the queue entirely.",
    meta: "US & Canada",
  },
];

export default function HomePage() {
  const posts = getPosts({ publishedOnly: true });
  const coffees = getCoffees(true);
  const announcement = getSetting("announcement") ?? undefined;
  const featured = coffees[0];
  const latest = posts.slice(0, 3);

  return (
    <>
      <Nav announcement={announcement} />

      <main>
        {/* ─────────── Hero ─────────── */}
        <section className="border-b border-border">
          <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-primary">Portland, Oregon — est. 2019</p>
                <h1 className="display mt-5 text-[clamp(2.75rem,7.5vw,5.5rem)] text-foreground">
                  Coffee worth
                  <br />
                  writing <span className="text-primary italic">about.</span>
                </h1>
                <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.8] text-muted-foreground">
                  We roast small batches of traceable specialty coffee — and we
                  publish what we learn: origin reports, brew recipes and the
                  occasional roast failure, straight from the drum.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="/roasts"
                    className="cursor-pointer rounded-full bg-foreground px-7 py-3.5 text-[13.5px] font-semibold text-white transition duration-200 hover:bg-primary"
                  >
                    Shop the roasts
                  </Link>
                  <Link
                    href="/journal"
                    className="cursor-pointer rounded-full border border-foreground/25 px-7 py-3.5 text-[13.5px] font-semibold text-foreground transition duration-200 hover:border-foreground/60"
                  >
                    Read the journal
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* live "roast drop" card — data straight from SQLite */}
            {featured && (
              <Reveal delay={0.12}>
                <Link href="/roasts" className="block cursor-pointer">
                  <div className="bento overflow-hidden">
                    <div className="flex items-center justify-between bg-primary px-6 py-3.5">
                      <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white/90">
                        On the shelf now
                      </span>
                      <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                        {featured.stock > 0 ? `${featured.stock} bags left` : "Sold out"}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            {featured.origin} · {featured.process}
                          </p>
                          <h2 className="display mt-2 text-[26px] text-foreground">
                            {featured.name}
                          </h2>
                        </div>
                        <span className="display text-[26px] text-primary">
                          ${featured.price}
                        </span>
                      </div>
                      <p className="mt-4 text-[15px] text-muted-foreground">
                        {featured.notes}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-[13px] text-muted-foreground">
                        <span>{featured.altitude} · {featured.roast_level} roast</span>
                        <span className="font-semibold text-foreground">
                          View all roasts →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )}
          </div>
        </section>

        {/* ─────────── Bento features ─────────── */}
        <section id="craft" className="scroll-mt-20 border-b border-border py-16 md:py-24">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-primary">How we work</p>
                <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,4.5vw,3.25rem)] text-foreground">
                  Four rules, printed on every bag.
                </h2>
              </div>
              <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted-foreground">
                The standards we hold ourselves to, in the order they actually
                matter.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.07} className={f.span}>
                  <article
                    className={`bento flex h-full flex-col justify-between p-7 ${
                      f.dark ? "border-deep bg-deep" : ""
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[12px] font-semibold tabular-nums ${
                          f.dark ? "text-[#ffd68a]" : "text-primary"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <h3
                        className={`display mt-4 whitespace-pre-line text-[22px] ${
                          f.dark ? "text-white" : "text-foreground"
                        }`}
                      >
                        {f.title}
                      </h3>
                      <p
                        className={`mt-3 text-[14.5px] leading-relaxed ${
                          f.dark ? "text-white/70" : "text-muted-foreground"
                        }`}
                      >
                        {f.body}
                      </p>
                    </div>
                    <p
                      className={`mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                        f.dark ? "text-white/50" : "text-muted-foreground"
                      }`}
                    >
                      {f.meta}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── Latest from the journal ─────────── */}
        <section className="border-b border-border py-16 md:py-24">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-primary">From the journal</p>
                <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.25rem)] text-foreground">
                  What we are learning.
                </h2>
              </div>
              <Link
                href="/journal"
                className="cursor-pointer text-[14px] font-semibold text-primary transition-colors hover:text-foreground"
              >
                All entries →
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {latest.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08} className="h-full">
                  <Link href={`/journal/${p.slug}`} className="block h-full cursor-pointer">
                    <article className="bento flex h-full flex-col overflow-hidden">
                      <div
                        className="flex h-36 items-end p-5"
                        style={{ background: p.cover_tone }}
                      >
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
                          {p.category}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="display text-[21px] leading-snug text-foreground">
                          {p.title}
                        </h3>
                        <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                        <p className="mt-5 border-t border-border pt-4 text-[12.5px] text-muted-foreground">
                          {fmtDate(p.created_at)} · {readingTime(p.body)} min read
                        </p>
                      </div>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── Roast strip ─────────── */}
        <section className="border-b border-border py-16 md:py-24">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-primary">The roasts</p>
                <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.25rem)] text-foreground">
                  Five coffees. No filler.
                </h2>
              </div>
              <Link
                href="/roasts"
                className="cursor-pointer text-[14px] font-semibold text-primary transition-colors hover:text-foreground"
              >
                Full roast list →
              </Link>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {coffees.slice(0, 3).map((c, i) => (
                <li key={c.id} className="h-full">
                  <Reveal delay={i * 0.07} className="h-full">
                    <Link href="/roasts" className="block h-full cursor-pointer">
                      <article className="bento flex h-full flex-col p-6">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            {c.origin}
                          </p>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              c.stock === 0
                                ? "bg-muted text-muted-foreground"
                                : c.stock < 15
                                  ? "bg-[#fef3c7] text-[#92400e]"
                                  : "bg-[#dcfce7] text-[#166534]"
                            }`}
                          >
                            {c.stock === 0 ? "Sold out" : c.stock < 15 ? "Low stock" : "In stock"}
                          </span>
                        </div>
                        <h3 className="display mt-3 text-[22px] text-foreground">{c.name}</h3>
                        <p className="mt-2 flex-1 text-[14.5px] text-muted-foreground">
                          {c.notes}
                        </p>
                        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                          <span className="text-[13px] text-muted-foreground">
                            {c.roast_level} · {c.altitude}
                          </span>
                          <span className="display text-[20px] text-primary">${c.price}</span>
                        </div>
                      </article>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─────────── Wholesale CTA ─────────── */}
        <section id="wholesale" className="scroll-mt-20 bg-deep py-16 md:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="eyebrow text-[#ffd68a]">Wholesale</p>
              <h2 className="display mt-4 max-w-[16ch] text-[clamp(2rem,4.5vw,3.25rem)] text-white">
                Cafés, kitchens and offices.
              </h2>
              <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.8] text-white/70">
                We supply twelve rooms around Portland with the same coffee we
                drink behind the counter — delivered on a roast-day schedule,
                with cupping notes in every box.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:justify-self-end">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm">
                <p className="text-[14.5px] leading-relaxed text-white/80">
                  Minimum 5 kg per order. Free delivery within Portland city
                  limits on roast days.
                </p>
                <a
                  href="mailto:wholesale@meridian.coffee?subject=Wholesale%20enquiry"
                  className="mt-6 inline-block cursor-pointer rounded-full bg-[#ffd68a] px-7 py-3.5 text-[13.5px] font-semibold text-deep transition duration-200 hover:bg-white"
                >
                  Request a sample box
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
