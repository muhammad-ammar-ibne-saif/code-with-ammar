const rows = [
  ["Next.js", "React Native", "Node.js", "Shopify", "GraphQL", "WordPress"],
  ["GoHighLevel", "TypeScript", "Claude API", "MongoDB", "Power BI", "n8n"],
];

/** Large tool names that slide as the page scrolls. Decorative: the same names are listed as text below. */
export function ToolBand() {
  return (
    <div className="band-rows velvet" aria-hidden="true">
      {rows.map((row) => (
        <p key={row[0]}>
          {row.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </p>
      ))}
    </div>
  );
}
