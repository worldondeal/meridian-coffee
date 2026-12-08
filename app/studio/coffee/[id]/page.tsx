import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CoffeeForm from "@/components/studio/CoffeeForm";
import { requireUser } from "@/lib/auth";
import { getCoffees } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit coffee — Studio",
  robots: { index: false },
};

export default async function EditCoffeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const coffee = getCoffees(false).find((c) => c.id === Number(id));
  if (!coffee) notFound();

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
          Edit coffee
        </h1>
        <p className="mt-1 font-mono text-[13.5px] text-zinc-500">/{coffee.slug}</p>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-6 md:p-8">
        <CoffeeForm coffee={coffee} />
      </div>
    </div>
  );
}
