type Block =
  | { kind: "h2"; text: string }
  | { kind: "quote"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "p"; text: string };

/** Minimal CMS body renderer: paragraphs, ## headings, 1. lists, > quotes. */
function parse(body: string): Block[] {
  const blocks: Block[] = [];
  const chunks = body.split(/\n{2,}/);

  for (const chunk of chunks) {
    const trimmed = chunk.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("## ")) {
      blocks.push({ kind: "h2", text: trimmed.slice(3).trim() });
    } else if (trimmed.startsWith("> ")) {
      blocks.push({ kind: "quote", text: trimmed.slice(2).trim() });
    } else if (/^(\d+\.\s)/.test(trimmed)) {
      blocks.push({
        kind: "list",
        items: trimmed.split("\n").map((l) => l.replace(/^\d+\.\s*/, "").trim()),
      });
    } else {
      blocks.push({ kind: "p", text: trimmed.replace(/\n/g, " ") });
    }
  }

  return blocks;
}

export default function PostBody({ body }: { body: string }) {
  const blocks = parse(body);

  return (
    <div className="space-y-7">
      {blocks.map((b, i) => {
        if (b.kind === "h2") {
          return (
            <h2
              key={i}
              className="display pt-4 text-[clamp(1.4rem,2.6vw,1.9rem)] text-foreground"
            >
              {b.text}
            </h2>
          );
        }
        if (b.kind === "quote") {
          return (
            <blockquote
              key={i}
              className="border-l-4 border-accent bg-card px-6 py-5 text-[17px] leading-[1.7] text-foreground italic"
            >
              {b.text}
            </blockquote>
          );
        }
        if (b.kind === "list") {
          return (
            <ol key={i} className="space-y-3 pl-1">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-4 text-[17px] leading-[1.8] text-foreground/85">
                  <span className="mt-1 h-6 w-6 shrink-0 rounded-full bg-primary text-center text-[12px] font-semibold leading-6 text-white">
                    {j + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={i} className="text-[17.5px] leading-[1.85] text-foreground/85">
            {b.text}
          </p>
        );
      })}
    </div>
  );
}
