"use client";

import { useActionState } from "react";
import { login } from "@/app/studio/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, { error: "" });

  return (
    <form action={formAction} className="grid gap-4">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.1em] text-zinc-500"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue="editor@meridian.coffee"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-[15px] text-zinc-900 focus:border-violet-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.1em] text-zinc-500"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-[15px] text-zinc-900 focus:border-violet-500 focus:outline-none"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 cursor-pointer rounded-lg bg-violet-600 px-4 py-3 text-[14.5px] font-semibold text-white transition duration-200 hover:bg-violet-700 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in to Studio"}
      </button>

      <p className="mt-1 rounded-lg bg-zinc-100 px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed text-zinc-600">
        demo — editor@meridian.coffee / roast2026
      </p>
    </form>
  );
}
