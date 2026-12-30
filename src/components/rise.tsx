/** A headline whose words rise into place on load. CSS only, so it never waits for scripts. */
export function Rise({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      <span className="rise">
        <span style={{ animationDelay: `${index * 55}ms` }}>{word}</span>
      </span>{" "}
    </span>
  ));
}
