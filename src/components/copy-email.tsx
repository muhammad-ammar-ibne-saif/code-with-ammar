"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <button type="button" className="copy" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {state === "copied" ? <path d="M5 13l4.5 4.5L19 7" /> : <path d="M9 9h11v11H9zM5 15H4V4h11v1" />}
        </svg>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" && "Email address copied"}
        {state === "failed" && "Copy did not work. Select the address and copy it by hand."}
      </span>
    </>
  );
}
