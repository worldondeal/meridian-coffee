import Link from "next/link";
import type { Metadata } from "next";
import { deleteCoffee, deletePost } from "@/app/studio/actions";
import { requireUser } from "@/lib/auth";
import { getCoffees, getDb, getPosts, getSubscriberCount } from "@/lib/db";
import { fmtDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard — Studio",
  robots: { index: false },
};

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireUser(); // login required

  const { saved } = await searchParams;
  const posts = getPosts({ publishedOnly: false });
  const coffees = getCoffees(false);
  const subscribers = getSubscriberCount();

  const db = getDb();
  const published = (
    db.prepare("SELECT COUNT(*) AS c FROM posts WHERE published = 1").get() as { c: number }
  ).c;
  const drafts = posts.length - published;

  const stats = [
    { label: "Journal entries", value: posts.length, detail: `${published} published · ${drafts} drafts` },
    { label: "Coffees", value: coffees.length, detail: `${coffees.filter((c) => c.stock > 0).length} in stock` },
    { label: "Subscribers", value: subscribers, detail: "Monday letter" },
    { label: "Schema", value: 6, detail: "posts · coffees · users · sessions · subscribers · settings" },
  ];

  return (
    <div className="grid gap-6">
      {/* page header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight text-zinc-900">
            Dashboard
          </h1>
          <p className="mt-1 text-[14.5px] text-zinc-500">
            Live content from SQLite — edits here appear on the public site
            immediately.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/studio/coffee/new"
            className="cursor-pointer rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-zinc-700 transition hover:border-zinc-500"
          >
            + New coffee
          </Link>
          <Link
            href="/studio/post/new"
            className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-violet-700"
          >
            + New entry
          </Link>
        </div>
      </div>

      {saved && (
        <p
          aria-live="polite"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[14px] font-medium text-emerald-800"
        >
          Saved — the public site has been revalidated.
        </p>
      )}

      {/* stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-zinc-200 bg-white p-5">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
              {s.label}
            </p>
            <p className="mt-1.5 text-[30px] font-semibold tabular-nums leading-none text-zinc-900">
              {s.value}
            </p>
            <p className="mt-2 text-[13px] leading-snug text-zinc-500">{s.detail}</p>
          </div>
        ))}
      </div>

      {/* posts table */}
      <section id="posts" className="scroll-mt-20">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-zinc-900">Journal entries</h2>
          <span className="text-[13px] text-zinc-500">{posts.length} total</span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-zinc-500">
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/70">
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/studio/post/${p.id}`}
                      className="cursor-pointer font-medium text-zinc-900 hover:text-violet-600"
                    >
                      {p.title}
                    </Link>
                    <p className="font-mono text-[12.5px] text-zinc-400">/{p.slug}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[14px] text-zinc-600">{p.category}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                        p.published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[14px] text-zinc-500">
                    {fmtDate(p.updated_at)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/studio/post/${p.id}`}
                        className="cursor-pointer text-[13.5px] font-semibold text-violet-600 hover:text-violet-800"
                      >
                        Edit
                      </Link>
                      {p.published === 1 && (
                        <Link
                          href={`/journal/${p.slug}`}
                          className="cursor-pointer text-[13.5px] text-zinc-500 hover:text-zinc-900"
                        >
                          View
                        </Link>
                      )}
                      <form action={deletePost}>
                        <input type="hidden" name="id" value={p.id} />
                        <button
                          type="submit"
                          className="cursor-pointer text-[13.5px] font-medium text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[14.5px] text-zinc-500">
                    No entries yet — create the first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* coffees table */}
      <section id="coffees" className="scroll-mt-20 pb-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-zinc-900">Roast list</h2>
          <span className="text-[13px] text-zinc-500">{coffees.length} total</span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-zinc-500">
                <th className="px-4 py-3">Coffee</th>
                <th className="px-4 py-3">Origin</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coffees.map((c) => (
                <tr key={c.id} className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/70">
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/studio/coffee/${c.id}`}
                      className="cursor-pointer font-medium text-zinc-900 hover:text-violet-600"
                    >
                      {c.name}
                    </Link>
                    <p className="text-[13px] text-zinc-500">{c.notes}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[14px] text-zinc-600">{c.origin}</td>
                  <td className="px-4 py-3.5 text-[14px] tabular-nums text-zinc-900">
                    ${c.price}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                        c.stock === 0
                          ? "bg-zinc-100 text-zinc-500"
                          : c.stock < 15
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {c.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/studio/coffee/${c.id}`}
                        className="cursor-pointer text-[13.5px] font-semibold text-violet-600 hover:text-violet-800"
                      >
                        Edit
                      </Link>
                      <form action={deleteCoffee}>
                        <input type="hidden" name="id" value={c.id} />
                        <button
                          type="submit"
                          className="cursor-pointer text-[13.5px] font-medium text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[13.5px] text-zinc-500">
          Every mutation runs through a session check — content can only be
          changed by a signed-in editor.
        </p>
      </section>
    </div>
  );
}
