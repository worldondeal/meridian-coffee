import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostBody from "@/components/PostBody";
import { getPostBySlug, getPosts } from "@/lib/db";
import { fmtDate, readingTime } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Entry not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.published !== 1) notFound();

  const related = getPosts({ publishedOnly: true, category: post.category })
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <>
      <Nav />

      <main>
        {/* header */}
        <section className="border-b border-border" style={{ background: `${post.cover_tone}12` }}>
          <div className="container-x max-w-[860px] py-14 md:py-20">
            <Link
              href="/journal"
              className="cursor-pointer text-[13.5px] font-semibold text-primary transition-colors hover:text-foreground"
            >
              ← Journal
            </Link>
            <p className="eyebrow mt-8 text-primary">{post.category}</p>
            <h1 className="display mt-4 text-[clamp(2.25rem,5.5vw,4rem)] text-foreground">
              {post.title}
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.75] text-muted-foreground">
              {post.excerpt}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-[13.5px] text-muted-foreground">
              <span className="font-medium text-foreground">{post.author}</span>
              <span>{fmtDate(post.created_at)}</span>
              <span>{readingTime(post.body)} min read</span>
            </div>
          </div>
        </section>

        {/* body */}
        <section className="py-12 md:py-16">
          <div className="container-x max-w-[760px]">
            <PostBody body={post.body} />
          </div>
        </section>

        {/* related */}
        {related.length > 0 && (
          <section className="border-t border-border py-14">
            <div className="container-x">
              <div className="flex items-end justify-between gap-6">
                <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] text-foreground">
                  More in {post.category}
                </h2>
                <Link
                  href="/journal"
                  className="cursor-pointer text-[14px] font-semibold text-primary transition-colors hover:text-foreground"
                >
                  All entries →
                </Link>
              </div>
              <ul className="mt-8 grid gap-5 md:grid-cols-2">
                {related.map((p) => (
                  <li key={p.id}>
                    <Link href={`/journal/${p.slug}`} className="block cursor-pointer">
                      <article className="bento p-6">
                        <div
                          className="mb-4 h-2 w-14 rounded-full"
                          style={{ background: p.cover_tone }}
                        />
                        <h3 className="display text-[20px] text-foreground">{p.title}</h3>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                        <p className="mt-4 text-[12.5px] text-muted-foreground">
                          {fmtDate(p.created_at)} · {readingTime(p.body)} min read
                        </p>
                      </article>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
