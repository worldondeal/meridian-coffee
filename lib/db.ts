import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./password";

/* ────────────────────────────────────────────────────────────
   Meridian Coffee Roasters — SQLite content store (CMS backend)
   Tables: posts, coffees, subscribers, settings
   The DB file lives in /data/meridian.db and self-seeds on first run.
   ──────────────────────────────────────────────────────────── */

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "meridian.db");

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  cover_tone: string;
  published: number;
  created_at: string;
  updated_at: string;
};

export type Coffee = {
  id: number;
  slug: string;
  name: string;
  origin: string;
  process: string;
  altitude: string;
  notes: string;
  price: number;
  roast_level: string;
  stock: number;
  published: number;
  created_at: string;
};

let _db: Database.Database | null = null;

function seed(db: Database.Database) {
  const postCount = db.prepare("SELECT COUNT(*) AS c FROM posts").get() as { c: number };
  if (postCount.c > 0) return;

  const insertPost = db.prepare(`
    INSERT INTO posts (slug, title, excerpt, body, category, author, cover_tone, published, created_at, updated_at)
    VALUES (@slug, @title, @excerpt, @body, @category, @author, @cover_tone, @published, @created_at, @updated_at)
  `);

  const now = new Date().toISOString();
  const posts = [
    {
      slug: "yirgacheffe-after-the-rains",
      title: "Yirgacheffe after the rains",
      excerpt:
        "We bought three lots from the Gedeo zone this season. Here is what the cupping table told us, and why two of them made it into the blend.",
      category: "Origins",
      author: "Nadia Fehr",
      cover_tone: "#92400e",
      published: 1,
      created_at: "2026-11-18T09:00:00.000Z",
      updated_at: "2026-11-18T09:00:00.000Z",
      body: `The harvest in Gedeo came three weeks late. Winter rains held off just long enough for the cherries to finish ripening, and the result is the cleanest Yirgacheffe we have tasted since 2021.

We cupped eighteen lots over two days at the washing station. Three made the cut. The winner — a 1,950 m lot from a cooperative of forty-one smallholders — scored 88.5 and arrived with a jasmine top note that survived roasting better than we expected.

## What the rains changed

Later harvests usually mean denser beans. Denser beans take heat differently: they need a longer Maillard phase before first crack, or the acidity turns sharp instead of bright. Our first two roast attempts were too fast. The third, with forty seconds more between charge and first crack, settled into the cup we wanted.

> The lot is expensive. It is also the first coffee in two years where the aroma off the grinder made the whole roasting room stop talking.

The other two lots are going into the Meridian house blend as 20% and 15% respectively — enough to lift the finish without competing with the Ethiopian base.

## How we will roast it

Light-medium, dropped thirty seconds after first crack, rested nine days before it ships. Grind coarser than you think for a V60; this one wants 60 g per litre, not 55.`,
    },
    {
      slug: "the-six-minute-pour-over",
      title: "The six-minute pour-over that finally works",
      excerpt:
        "A slow, deliberate recipe for dense African coffees — and the one variable that matters more than grind size.",
      category: "Brew Guides",
      author: "Tomás Herrera",
      cover_tone: "#a16207",
      published: 1,
      created_at: "2026-11-04T09:00:00.000Z",
      updated_at: "2026-11-04T09:00:00.000Z",
      body: `Most pour-over advice optimises for speed. This recipe optimises for clarity, and it takes six minutes. It works best on dense, high-grown coffees — anything from Ethiopia, Kenya or Colombia above 1,700 m.

## The recipe

18 g of coffee, 300 g of water at 96 °C, medium-fine grind.

Bloom with 60 g of water and wait a full sixty seconds. This is the variable everyone rushes. A sixty-second bloom on dense beans lets the CO₂ leave the bed before you start extracting — the draw-down that follows is even, and evenness is the whole game.

Pour in two stages of 120 g, each in slow concentric circles, letting the bed drop to just above the grounds between stages. Target finish: five and a half to six minutes.

## Why it works

> If your draw-down finishes in two minutes, you are not under-extracting — you are bypassing the bed.

The long bloom plus staged pours keeps the bed saturated without flooding it. The result is a cup where the acidity reads as fruit rather than sourness, and the finish holds for twenty seconds or more.

Clean the filter with plenty of rinse water. Paper taste will undo everything above.`,
    },
    {
      slug: "why-we-stopped-roasting-on-fridays",
      title: "Why we stopped roasting on Fridays",
      excerpt:
        "Freshness is not the same as speed. After six months of shipping same-day roasts, we changed the schedule.",
      category: "Roastery",
      author: "Nadia Fehr",
      cover_tone: "#1c1207",
      published: 1,
      created_at: "2026-10-21T09:00:00.000Z",
      updated_at: "2026-10-21T09:00:00.000Z",
      body: `For a while we roasted Friday mornings so weekend orders would ship the same day. Customers liked it. We stopped, and nobody complained — which tells you something.

Coffee needs rest. A bean roasted at 8 a.m. is still off-gassing at 4 p.m.; packed that afternoon it arrives at your door tasting flat, no matter how good the green was.

## The new schedule

We roast Monday and Wednesday only. Orders placed before Sunday evening ship Tuesday; orders before Wednesday evening ship Thursday. Every bag therefore rests a minimum of eighteen hours before it leaves the building, and most rest two to three days.

> Freshness is not the same as speed. The fastest way to ruin good coffee is to ship it while it is still breathing carbon dioxide.

## What changed downstream

Roast days are now long and uninterrupted — two full days a week instead of five interrupted ones — which means the drum runs at a steady temperature and our roast-to-roast variance dropped noticeably.

The only loss: Friday morning espresso at the counter. We drink decaf on Fridays now. It is not the same, but the cups on Monday are better.`,
    },
    {
      slug: "colombia-huila-heatmaps",
      title: "Reading a Huila heat map",
      excerpt:
        "Farm-level temperature data from a single Huila cooperative — and the two altitudes that keep outperforming.",
      category: "Origins",
      author: "Nadia Fehr",
      cover_tone: "#6366f1",
      published: 1,
      created_at: "2026-10-02T09:00:00.000Z",
      updated_at: "2026-10-02T09:00:00.000Z",
      body: `Our partner cooperative in Huila installed weather stations at four altitudes in 2024. Two years of data is now enough to say something useful about where the best lots come from.

## The pattern

Lots between 1,750 and 1,850 m consistently outscored both lower and higher plots. Below 1,700 m, nights are too warm and the cherries ripen quickly — sweetness suffers. Above 1,950 m, growth is slow and the beans are extremely dense; beautiful in the cup, but hard to roast consistently at scale.

> The sweet spot is not the highest ground. It is the altitude where day and night disagree by exactly the right amount.

## What we do with it

We now buy by altitude band rather than by farm, which has changed how we contract: one blend of two farms at 1,800 m, rather than two single-farm lots that taste more different than our customers want.

The heat maps are published in full each year. If you roast too, they are free to use — write to us and we will send the CSV.`,
    },
    {
      slug: "the-1-16-question",
      title: "The 1:16 question",
      excerpt:
        "Brew ratios are conventions, not laws. Where we land on strength, and what to change first when a cup disappoints.",
      category: "Brew Guides",
      author: "Tomás Herrera",
      cover_tone: "#92400e",
      published: 1,
      created_at: "2026-09-15T09:00:00.000Z",
      updated_at: "2026-09-15T09:00:00.000Z",
      body: `Every recipe eventually collides with the same question: how strong? The specialty consensus sits at 1:16, and it is a good default — but it is a default, not a law.

## Adjusting strength without wrecking extraction

Change one variable at a time, in this order: grind, then ratio, then temperature.

If the cup is thin but not sour, grind finer before you add coffee — finer grind increases extraction and body together. If the cup is bitter and drying, the ratio is usually the culprit: move from 1:16 to 1:16.5 before touching temperature.

> The ratio sets how strong the cup is. The grind sets how good it tastes. Confusing the two is the most common home-brewing mistake.

## Our house standard

1:16.5 for filter, 1:15 for espresso-based drinks where milk is involved. Both are printed on every bag we ship, alongside the roast date and the altitude of the lot — because the number only means something next to the coffee it describes.`,
    },
    {
      slug: "decaf-without-apologies",
      title: "Decaf without apologies",
      excerpt:
        "We switched to sugarcane-process decaf from Valle del Cauca. It tastes like coffee, which should not be remarkable.",
      category: "Roastery",
      author: "Tomás Herrera",
      cover_tone: "#a16207",
      published: 1,
      created_at: "2026-08-29T09:00:00.000Z",
      updated_at: "2026-08-29T09:00:00.000Z",
      body: `Decaf has a reputation problem, and mostly it deserves it. Then we tasted the sugarcane-process lots from Valle del Cauca at origin and changed our minds.

## The process

Ethyl acetate derived from sugarcane is used to strip caffeine — a method that has existed for decades but is rarely done with good green coffee. The lot we buy scored 85 on the table, which is not a decaf score; it is just a score.

> The problem with decaf was never the process. It was the quality of the coffee chosen for it.

## How we roast it

Decaf beans are more porous after processing, so they take heat faster: we drop the charge temperature by 12 °C and extend the ramp. The result holds sweetness through the finish — no woody, no flat.

It ships as a permanent part of the range, not a seasonal apology. The bag looks identical to every other bag on the shelf, because there is nothing to hide.`,
    },
  ];

  const tx = db.transaction(() => {
    for (const p of posts) insertPost.run(p);
  });
  tx();

  const insertCoffee = db.prepare(`
    INSERT INTO coffees (slug, name, origin, process, altitude, notes, price, roast_level, stock, published, created_at)
    VALUES (@slug, @name, @origin, @process, @altitude, @notes, @price, @roast_level, @stock, @published, @created_at)
  `);

  const coffees = [
    {
      slug: "yirgacheffe-gedeo",
      name: "Yirgacheffe · Gedeo",
      origin: "Ethiopia",
      process: "Washed",
      altitude: "1,950 m",
      notes: "Jasmine · bergamot · white peach",
      price: 22,
      roast_level: "Light",
      stock: 34,
      published: 1,
      created_at: now,
    },
    {
      slug: "huila-san-agustin",
      name: "Huila · San Agustín",
      origin: "Colombia",
      process: "Washed",
      altitude: "1,800 m",
      notes: "Red apple · caramel · cocoa nib",
      price: 19,
      roast_level: "Medium",
      stock: 51,
      published: 1,
      created_at: now,
    },
    {
      slug: "nyamasheke-natural",
      name: "Nyamasheke · Natural",
      origin: "Rwanda",
      process: "Natural",
      altitude: "1,720 m",
      notes: "Blackberry · hibiscus · dark chocolate",
      price: 24,
      roast_level: "Light-medium",
      stock: 12,
      published: 1,
      created_at: now,
    },
    {
      slug: "meridian-house-blend",
      name: "Meridian House Blend",
      origin: "Ethiopia / Colombia",
      process: "Washed",
      altitude: "1,750–1,950 m",
      notes: "Stone fruit · brown sugar · long finish",
      price: 17,
      roast_level: "Medium",
      stock: 88,
      published: 1,
      created_at: now,
    },
    {
      slug: "valle-decafe",
      name: "Valle Decaf",
      origin: "Colombia",
      process: "Sugarcane EA",
      altitude: "1,650 m",
      notes: "Orange peel · panela · almond",
      price: 18,
      roast_level: "Medium",
      stock: 0,
      published: 1,
      created_at: now,
    },
  ];

  const tx2 = db.transaction(() => {
    for (const c of coffees) insertCoffee.run(c);
  });
  tx2();

  db.prepare(
    `INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES
     ('tagline', 'Small-batch specialty coffee, roasted in Portland since 2019.', ?),
     ('announcement', 'Free shipping on orders over $45 — Yirgacheffe just landed.', ?)
  `).run(now, now);
}

export function getDb(): Database.Database {
  if (_db) return _db;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Roastery',
      author TEXT NOT NULL DEFAULT 'Meridian',
      cover_tone TEXT NOT NULL DEFAULT '#92400e',
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coffees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      origin TEXT NOT NULL DEFAULT '',
      process TEXT NOT NULL DEFAULT '',
      altitude TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      price REAL NOT NULL DEFAULT 0,
      roast_level TEXT NOT NULL DEFAULT 'Medium',
      stock INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  // demo CMS account (INSERT OR IGNORE → runs on every boot, harmless after first)
  db.prepare(
    `INSERT OR IGNORE INTO users (email, name, role, password_hash, created_at)
     VALUES (?, ?, ?, ?, ?)`
  ).run(
    "editor@meridian.coffee",
    "Studio Editor",
    "editor",
    hashPassword("roast2026"),
    new Date().toISOString()
  );

  seed(db);
  _db = db;
  return db;
}

/* ──────────────────── queries ──────────────────── */

export function getPosts(opts: { publishedOnly?: boolean; category?: string } = {}): Post[] {
  const db = getDb();
  let sql = "SELECT * FROM posts";
  const where: string[] = [];
  if (opts.publishedOnly) where.push("published = 1");
  if (opts.category) where.push("category = @category");
  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql += " ORDER BY created_at DESC";
  return db.prepare(sql).all(opts.category ? { category: opts.category } : {}) as Post[];
}

export function getPostBySlug(slug: string): Post | undefined {
  return getDb().prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as Post | undefined;
}

export function getPostById(id: number): Post | undefined {
  return getDb().prepare("SELECT * FROM posts WHERE id = ?").get(id) as Post | undefined;
}

export function getCategories(): string[] {
  const rows = getDb()
    .prepare("SELECT DISTINCT category FROM posts WHERE published = 1 ORDER BY category")
    .all() as { category: string }[];
  return rows.map((r) => r.category);
}

export function getCoffees(publishedOnly = true): Coffee[] {
  const db = getDb();
  const sql = publishedOnly
    ? "SELECT * FROM coffees WHERE published = 1 ORDER BY name"
    : "SELECT * FROM coffees ORDER BY name";
  return db.prepare(sql).all() as Coffee[];
}

export function getSetting(key: string): string | undefined {
  const row = getDb().prepare("SELECT value FROM settings WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value;
}

export function getSubscriberCount(): number {
  const row = getDb().prepare("SELECT COUNT(*) AS c FROM subscribers").get() as { c: number };
  return row.c;
}
