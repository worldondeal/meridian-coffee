import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostForm from "@/components/studio/PostForm";
import { requireUser } from "@/lib/auth";
import { getPostById } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit entry — Studio",
  robots: { index: false },
};

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const post = getPostById(Number(id));
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-[860px]">
      <div className="mb-6">
        <Link
          href="/studio"
          className="cursor-pointer text-[13.5px] font-medium text-zinc-500 hover:text-zinc-900"
        >
          ← Dashboard
        </Link>
        <h1 className="mt-2 text-[26px] font-semibold tracking-tight text-zinc-900">
          Edit entry
        </h1>
        <p className="mt-1 font-mono text-[13.5px] text-zinc-500">/{post.slug}</p>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-6 md:p-8">
        <PostForm post={post} />
      </div>
    </div>
  );
}
