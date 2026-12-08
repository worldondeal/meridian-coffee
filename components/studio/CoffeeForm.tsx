import Link from "next/link";
import { saveCoffee } from "@/app/studio/actions";
import type { Coffee } from "@/lib/db";

const input =
  "w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none";
const label = "block text-[13px] font-semibold text-zinc-700 mb-1.5";

const ROAST_LEVELS = ["Light", "Light-medium", "Medium", "Medium-dark", "Dark"];

export default function CoffeeForm({ coffee }: { coffee?: Coffee }) {
  return (
    <form action={saveCoffee} className="grid gap-6">
      {coffee && <input type="hidden" name="id" value={coffee.id} />}

      <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <div>
          <label className={label} htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={coffee?.name ?? ""}
            placeholder="Yirgacheffe · Gedeo"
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
            defaultValue={coffee?.slug ?? ""}
            placeholder="generated-from-name"
            className={input}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className={label} htmlFor="origin">
            Origin
          </label>
          <input
            id="origin"
            name="origin"
            defaultValue={coffee?.origin ?? ""}
            placeholder="Ethiopia"
            className={input}
          />
        </div>
        <div>
          <label className={label} htmlFor="process">
            Process
          </label>
          <input
            id="process"
            name="process"
            defaultValue={coffee?.process ?? ""}
            placeholder="Washed"
            className={input}
          />
        </div>
        <div>
          <label className={label} htmlFor="altitude">
            Altitude
          </label>
          <input
            id="altitude"
            name="altitude"
            defaultValue={coffee?.altitude ?? ""}
            placeholder="1,950 m"
            className={input}
          />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="notes">
          Tasting notes
        </label>
        <input
          id="notes"
          name="notes"
          defaultValue={coffee?.notes ?? ""}
          placeholder="Jasmine · bergamot · white peach"
          className={input}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className={label} htmlFor="price">
            Price (USD)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step="0.5"
            required
            defaultValue={coffee?.price ?? 20}
            className={input}
          />
        </div>
        <div>
          <label className={label} htmlFor="roast_level">
            Roast level
          </label>
          <select
            id="roast_level"
            name="roast_level"
            defaultValue={coffee?.roast_level ?? "Medium"}
            className={input}
          >
            {ROAST_LEVELS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="stock">
            Stock (bags)
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            min={0}
            defaultValue={coffee?.stock ?? 0}
            className={input}
          />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={coffee ? coffee.published === 1 : true}
          className="h-4.5 w-4.5 accent-violet-600"
        />
        <span className="text-[14.5px] text-zinc-700">
          Published — visible on the public roast list
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-6">
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-violet-600 px-6 py-3 text-[14px] font-semibold text-white transition duration-200 hover:bg-violet-700"
        >
          {coffee ? "Save changes" : "Create coffee"}
        </button>
        <Link
          href="/studio"
          className="cursor-pointer rounded-lg border border-zinc-300 px-6 py-3 text-[14px] font-semibold text-zinc-700 transition duration-200 hover:border-zinc-500"
        >
          Cancel
        </Link>
        {coffee?.published === 1 && (
          <Link
            href="/roasts"
            className="cursor-pointer px-2 py-3 text-[14px] font-semibold text-violet-600 hover:text-violet-800"
          >
            View live →
          </Link>
        )}
      </div>
    </form>
  );
}
