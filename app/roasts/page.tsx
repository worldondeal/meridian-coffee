import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getCoffees } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Roasts",
  description:
    "The current Meridian roast list — traceable single origins and the house blend, roasted Monday and Wednesday.",
};

export default function RoastsPage() {
  const coffees = getCoffees(true);

  return (
    <>
      <Nav />

      <main>
        <section className="border-b border-border py-14 md:py-20">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow text-primary">The roast list</p>
              <h1 className="display mt-4 max-w-[18ch] text-[clamp(2.5rem,6vw,4.5rem)] text-foreground">
                What is on the
                <span className="text-primary italic"> shelf.</span>
              </h1>
              <p className="mt-5 max-w-[56ch] text-[16.5px] leading-[1.8] text-muted-foreground">
                Stock counts are live from the roastery database. Roast days are
                Monday and Wednesday; everything ships after an eighteen-hour
                rest.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-x">
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {coffees.map((c, i) => (
                <li key={c.id} className="h-full">
                  <Reveal delay={(i % 3) * 0.07} className="h-full">
                    <article className="bento flex h-full flex-col p-7">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            {c.origin} · {c.process}
                          </p>
                          <h2 className="display mt-2 text-[24px] text-foreground">
                            {c.name}
                          </h2>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                            c.stock === 0
                              ? "bg-muted text-muted-foreground"
                              : c.stock < 15
                                ? "bg-[#fef3c7] text-[#92400e]"
                                : "bg-[#dcfce7] text-[#166534]"
                          }`}
                        >
                          {c.stock === 0 ? "Sold out" : c.stock < 15 ? `Only ${c.stock} left` : "In stock"}
                        </span>
                      </div>

                      <p className="mt-4 text-[15.5px] text-muted-foreground">{c.notes}</p>

                      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-5 text-[13.5px]">
                        <div>
                          <dt className="text-muted-foreground">Altitude</dt>
                          <dd className="font-medium text-foreground">{c.altitude}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground">Roast</dt>
                          <dd className="font-medium text-foreground">{c.roast_level}</dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                        <span className="display text-[24px] text-primary">${c.price}</span>
                        <button
                          type="button"
                          disabled={c.stock === 0}
                          className="cursor-pointer rounded-full bg-foreground px-6 py-3 text-[13px] font-semibold text-white transition duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                        >
                          {c.stock === 0 ? "Sold out" : "Add to bag"}
                        </button>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
