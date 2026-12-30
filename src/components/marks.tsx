import type { SVGProps } from "react";

export function Flame(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M13.5 0C12.5 8 2 13 2 21.5C2 27.5 6.4 32 12 32S22 27.5 22 21.5C22 13.5 15 9 13.5 0Z" />
    </svg>
  );
}
