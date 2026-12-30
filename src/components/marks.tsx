import type { SVGProps } from "react";

/** The mark: a letter A that is also a flame. */
export function Mark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M36 1C34 19 7 33 5 63L20 63C21 58 22 54 24 51L41 51C43 54 44 58 45 63L60 63C60 36 41 25 36 1ZM33 23C32 31 28 36 27 41L39 41C39 35 35 30 33 23Z"
      />
    </svg>
  );
}

export function Flame(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M13.5 0C12.5 8 2 13 2 21.5C2 27.5 6.4 32 12 32S22 27.5 22 21.5C22 13.5 15 9 13.5 0Z" />
    </svg>
  );
}
