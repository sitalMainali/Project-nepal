import { Fragment } from "react";

/** Plain text of a heading written with *emphasis* marks. */
export const plain = (s: string) => s.replace(/\*/g, "");

/** Renders *emphasised* words in the logo's italic serif. */
export function Emph({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\*[^*]+\*)/g).map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? <em key={i} className="accent">{p.slice(1, -1)}</em> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}
