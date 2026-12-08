import Link from "next/link";
import { logout } from "@/app/studio/actions";
import { getSessionUser } from "@/lib/auth";
import { StudioNav } from "./StudioNav";

/**
 * Admin chrome for every /studio route: dark sidebar + topbar.
 * Visually deliberately unlike the marketing site (no serif display type,
 * no cream palette, no rounded bento cards — dense, utilitarian).
 */
export default async function StudioShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) return <>{children}</>; // login page renders bare

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-dvh bg-[#f4f4f6] text-zinc-900">
      {/* sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col justify-between bg-[#101014] md:flex">
        <div className="pt-5">
          <Link href="/" className="mb-6 flex items-center gap-2.5 px-6">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="none" stroke="#c4b5fd" strokeWidth="2" />
              <path
                d="M2 12h20M12 2c3 3.2 3 16.8 0 20M12 2c-3 3.2-3 16.8 0 20"
                fill="none"
                stroke="#c4b5fd"
                strokeWidth="1.4"
              />
            </svg>
            <span className="text-[14.5px] font-semibold tracking-tight text-white">
              Meridian <span className="text-violet-300">Studio</span>
            </span>
          </Link>
          <StudioNav />
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 px-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 text-[12px] font-bold text-violet-200">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-medium text-white">{user.name}</p>
              <p className="truncate text-[11.5px] uppercase tracking-wide text-white/40">
                {user.role}
              </p>
            </div>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="w-full cursor-pointer rounded-md border border-white/15 px-3 py-2 text-[13px] font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* content column */}
      <div className="flex min-w-0 flex-1 flex-col md:pl-[232px]">
        {/* topbar */}
        <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-8">
            <div className="min-w-0 md:hidden">
              <StudioNav compact />
            </div>
            <p className="hidden text-[13px] text-zinc-500 md:block">
              Content studio · <span className="font-mono text-zinc-400">SQLite</span> ·
              live
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                target="_blank"
                className="hidden cursor-pointer text-[13px] font-medium text-zinc-500 transition-colors hover:text-zinc-900 sm:block"
              >
                View site ↗
              </Link>
              <form action={logout} className="sm:hidden">
                <button
                  type="submit"
                  className="cursor-pointer text-[13px] font-medium text-zinc-500"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
