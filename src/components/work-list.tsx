"use client";

import { type ReactNode, useState } from "react";
import type { Kind } from "@/content/projects";

/** Cards are rendered on the server; this only shows and hides them. */
export function WorkList({ kinds, items }: { kinds: Kind[]; items: { id: string; kinds: Kind[]; card: ReactNode }[] }) {
  const [kind, setKind] = useState<Kind | "All">("All");
  const shown = items.filter((item) => kind === "All" || item.kinds.includes(kind));
  return (
    <>
      <div className="filter mb-12" role="group" aria-label="Show projects by type">
        {(["All", ...kinds] as const).map((name) => (
          <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)}>
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} projects shown
      </p>
      <ul className="cards">
        {shown.map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
      </ul>
    </>
  );
}
