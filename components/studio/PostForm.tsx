import Link from "next/link";
import { savePost } from "@/app/studio/actions";
import { getDb, type Post } from "@/lib/db";

const input =
  "w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none";
const label = "block text-[13px] font-semibold text-zinc-700 mb-1.5";

export default function PostForm({ post }: { post?: Post }) {
  const db = getDb();
  const categories = (
    db.prepare("SELECT DISTINCT category FROM posts ORDER BY category").all() as { category: string }[]
  ).map((r) => r.category);

  return (
    <form action={savePost} className="grid gap-6">
      {post && <input type="hidden" name="id" value={post.id} />}

      <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <div>
          <label className={label} htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={post?.title ?? ""}
            placeholder="Yirgacheffe after the rains"
            className={input}
          />
        </div>
        <div>
          <label className={label} htmlFor="slug">
            Slug <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={post?.slug ?? ""}
            placeholder="generated-from-title"
            className={input}
          />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="excerpt">
          Excerpt — shown on cards and in search results
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={post?.excerpt ?? ""}
          placeholder="One or two sentences that make people click."
          className={input}
        />
      </div>

      <div>
        <label className={label} htmlFor="body">
          Body — blank line separates paragraphs, <code className="text-primary">## Heading</code>,{" "}
          <code className="text-primary">&gt; quote</code>, <code className="text-primary">1. list</code>
        </label>
        <textarea
          id="body"
          name="body"
          rows={16}
          defaultValue={post?.body ?? ""}
          placeholder={"The harvest came late this year…\n\n## What changed\n\nDetails here."}
          className={`${input} font-mono text-[14px] leading-relaxed`}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className={label} htmlFor="category">
            Category
          </label>
          <input
            id="category"
            name="category"
            list="category-list"
            defaultValue={post?.category ?? "Roastery"}
            className={input}
          />
          <datalist id="category-list">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <div>
          <label className={label} htmlFor="author">
            Author
          </label>
          <input
            id="author"
            name="author"
            defaultValue={post?.author ?? "Meridian"}
            className={input}
          />
        </div>
        <div>
          <label className={label} htmlFor="cover_tone">
            Cover colour
          </label>
          <input
            id="cover_tone"
            name="cover_tone"
            type="color"
            defaultValue={post?.cover_tone ?? "#92400e"}
            className="h-[46px] w-full cursor-pointer rounded-lg border border-zinc-300 bg-white p-1.5"
          />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={post?.published === 1}
          className="h-4.5 w-4.5 accent-violet-600"
        />
        <span className="text-[14.5px] text-zinc-700">
          Published — visible on the public journal
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-6">
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-violet-600 px-6 py-3 text-[14px] font-semibold text-white transition duration-200 hover:bg-violet-700"
        >
          {post ? "Save changes" : "Create entry"}
        </button>
        <Link
          href="/studio"
          className="cursor-pointer rounded-lg border border-zinc-300 px-6 py-3 text-[14px] font-semibold text-zinc-700 transition duration-200 hover:border-zinc-500"
        >
          Cancel
        </Link>
        {post?.published === 1 && (
          <Link
            href={`/journal/${post.slug}`}
            className="cursor-pointer px-2 py-3 text-[14px] font-semibold text-violet-600 hover:text-violet-800"
          >
            View live →
          </Link>
        )}
      </div>
    </form>
  );
}
