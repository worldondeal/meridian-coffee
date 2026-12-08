"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSession, destroySession, requireUser } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { getDb } from "@/lib/db";

/* ──────────────────── auth ──────────────────── */

export async function login(
  _prev: { error: string },
  formData: FormData
): Promise<{ error: string }> {
  const email = text(formData.get("email")).toLowerCase();
  const password = typeof formData.get("password") === "string" ? String(formData.get("password")) : "";

  const user = getDb()
    .prepare("SELECT id, password_hash FROM users WHERE email = ?")
    .get(email) as { id: number; password_hash: string } | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: "Incorrect email or password." };
  }

  await createSession(user.id);
  redirect("/studio");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/studio/login");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

function uniqueSlug(table: "posts" | "coffees", base: string, ignoreId?: number): string {
  const db = getDb();
  let slug = base || "untitled";
  let n = 1;
  for (;;) {
    const row = db
      .prepare(`SELECT id FROM ${table} WHERE slug = ?${ignoreId ? " AND id != ?" : ""}`)
      .get(ignoreId ? [slug, ignoreId] : [slug]) as { id: number } | undefined;
    if (!row) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

function text(value: FormDataEntryValue | null, fallback = ""): string {
  const str = typeof value === "string" ? value.trim() : "";
  return str || fallback;
}

/* ──────────────────── posts ──────────────────── */

export async function savePost(formData: FormData): Promise<void> {
  await requireUser(); // auth guard — mutations are login-only
  const db = getDb();
  const idRaw = text(formData.get("id"));
  const id = idRaw ? Number(idRaw) : null;
  const title = text(formData.get("title"), "Untitled");
  const slug = uniqueSlug("posts", slugify(text(formData.get("slug"), title)), id ?? undefined);
  const excerpt = text(formData.get("excerpt"));
  const body = text(formData.get("body"));
  const category = text(formData.get("category"), "Roastery");
  const author = text(formData.get("author"), "Meridian");
  const cover_tone = text(formData.get("cover_tone"), "#92400e");
  const published = formData.get("published") ? 1 : 0;
  const now = new Date().toISOString();

  if (id) {
    db.prepare(
      `UPDATE posts SET slug = @slug, title = @title, excerpt = @excerpt, body = @body,
       category = @category, author = @author, cover_tone = @cover_tone,
       published = @published, updated_at = @now WHERE id = @id`
    ).run({ id, slug, title, excerpt, body, category, author, cover_tone, published, now });
  } else {
    db.prepare(
      `INSERT INTO posts (slug, title, excerpt, body, category, author, cover_tone, published, created_at, updated_at)
       VALUES (@slug, @title, @excerpt, @body, @category, @author, @cover_tone, @published, @now, @now)`
    ).run({ slug, title, excerpt, body, category, author, cover_tone, published, now });
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/studio");
  redirect("/studio?saved=post");
}

export async function deletePost(formData: FormData): Promise<void> {
  await requireUser();
  const id = Number(text(formData.get("id")));
  if (!Number.isFinite(id)) return;
  getDb().prepare("DELETE FROM posts WHERE id = ?").run(id);
  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/studio");
}

/* ──────────────────── coffees ──────────────────── */

export async function saveCoffee(formData: FormData): Promise<void> {
  await requireUser();
  const db = getDb();
  const idRaw = text(formData.get("id"));
  const id = idRaw ? Number(idRaw) : null;
  const name = text(formData.get("name"), "Untitled coffee");
  const slug = uniqueSlug("coffees", slugify(text(formData.get("slug"), name)), id ?? undefined);
  const origin = text(formData.get("origin"));
  const process = text(formData.get("process"));
  const altitude = text(formData.get("altitude"));
  const notes = text(formData.get("notes"));
  const price = Number(text(formData.get("price"), "0")) || 0;
  const roast_level = text(formData.get("roast_level"), "Medium");
  const stock = Number(text(formData.get("stock"), "0")) || 0;
  const published = formData.get("published") ? 1 : 0;
  const now = new Date().toISOString();

  if (id) {
    db.prepare(
      `UPDATE coffees SET slug = @slug, name = @name, origin = @origin, process = @process,
       altitude = @altitude, notes = @notes, price = @price, roast_level = @roast_level,
       stock = @stock, published = @published WHERE id = @id`
    ).run({ id, slug, name, origin, process, altitude, notes, price, roast_level, stock, published });
  } else {
    db.prepare(
      `INSERT INTO coffees (slug, name, origin, process, altitude, notes, price, roast_level, stock, published, created_at)
       VALUES (@slug, @name, @origin, @process, @altitude, @notes, @price, @roast_level, @stock, @published, @now)`
    ).run({ slug, name, origin, process, altitude, notes, price, roast_level, stock, published, now });
  }

  revalidatePath("/");
  revalidatePath("/roasts");
  revalidatePath("/studio");
  redirect("/studio?saved=coffee");
}

export async function deleteCoffee(formData: FormData): Promise<void> {
  await requireUser();
  const id = Number(text(formData.get("id")));
  if (!Number.isFinite(id)) return;
  getDb().prepare("DELETE FROM coffees WHERE id = ?").run(id);
  revalidatePath("/");
  revalidatePath("/roasts");
  revalidatePath("/studio");
}

/* ──────────────────── newsletter ──────────────────── */

export async function subscribe(
  _prev: { ok: boolean; message: string },
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  const email = text(formData.get("email")).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  try {
    getDb()
      .prepare("INSERT INTO subscribers (email, created_at) VALUES (?, ?)")
      .run(email, new Date().toISOString());
    return { ok: true, message: "You’re on the list — first letter arrives Monday." };
  } catch {
    return { ok: false, message: "That address is already subscribed." };
  }
}
