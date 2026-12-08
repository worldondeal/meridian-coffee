import Link from "next/link";
import type { Metadata } from "next";
import CoffeeForm from "@/components/studio/CoffeeForm";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New coffee — Studio",
  robots: { index: false },
};

export default async function NewCoffeePage() {
  await requireUser();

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
          New coffee
        </h1>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-6 md:p-8">
        <CoffeeForm />
      </div>
    </div>
  );
}
