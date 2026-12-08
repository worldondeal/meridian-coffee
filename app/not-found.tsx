import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 text-center">
      <p className="eyebrow text-primary">404</p>
      <h1 className="display mt-4 text-[clamp(2.5rem,7vw,4.5rem)] text-foreground">
        This page went
        <br />
        <span className="text-primary italic">unroasted.</span>
      </h1>
      <p className="mt-5 max-w-[46ch] text-[16.5px] text-muted-foreground">
        The entry you are looking for was moved, unpublished or never existed.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="cursor-pointer rounded-full bg-foreground px-7 py-3.5 text-[13.5px] font-semibold text-white transition duration-200 hover:bg-primary"
        >
          Back home
        </Link>
        <Link
          href="/journal"
          className="cursor-pointer rounded-full border border-foreground/25 px-7 py-3.5 text-[13.5px] font-semibold text-foreground transition duration-200 hover:border-foreground/60"
        >
          Browse the journal
        </Link>
      </div>
    </main>
  );
}
