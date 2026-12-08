import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/studio/LoginForm";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign in — Studio",
  robots: { index: false },
};

export default async function StudioLoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/studio");

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#101014] px-5 py-12">
      <div className="w-full max-w-[400px]">
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#c4b5fd" strokeWidth="2" />
            <path
              d="M2 12h20M12 2c3 3.2 3 16.8 0 20M12 2c-3 3.2-3 16.8 0 20"
              fill="none"
              stroke="#c4b5fd"
              strokeWidth="1.4"
            />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Meridian <span className="text-violet-300">Studio</span>
          </span>
        </Link>

        <div className="rounded-xl border border-white/10 bg-white p-7 shadow-2xl">
          <h1 className="text-[22px] font-semibold tracking-tight text-zinc-900">
            Content management
          </h1>
          <p className="mb-6 mt-1 text-[14px] text-zinc-500">
            Sign in to create, publish and manage journal entries and the roast
            list.
          </p>
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-[13px] text-white/45">
          Protected by SQLite sessions ·{" "}
          <Link href="/" className="underline hover:text-white/80">
            back to the site
          </Link>
        </p>
      </div>
    </main>
  );
}
