"use client";

import { useEffect, useRef } from "react";

type CalApi = { (...args: unknown[]): void; q?: unknown[]; ns?: Record<string, CalApi>; loaded?: boolean };
declare global {
  interface Window {
    Cal?: CalApi;
  }
}

/** Cal.com's own loader: it queues calls until the script arrives. */
function loadCal() {
  if (window.Cal) return window.Cal;
  const cal: CalApi = (...args) => {
    (cal.q ??= []).push(args);
  };
  cal.q = [];
  cal.ns = {};
  cal.loaded = true;
  window.Cal = cal;
  const script = document.createElement("script");
  script.src = "https://app.cal.com/embed/embed.js";
  script.async = true;
  document.head.appendChild(script);
  return cal;
}

export function Calendar({ link }: { link: string }) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const cal = loadCal();
    cal("init", { origin: "https://app.cal.com" });
    cal("inline", { elementOrSelector: "#calendar", calLink: link, config: { layout: "month_view", theme: "light" } });
    cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#8f1d2c", "cal-brand-text": "#ffffff" } }, hideEventTypeDetails: false });
  }, [link]);

  return (
    <div>
      <div id="calendar" className="min-h-120" />
      <p className="mt-4 text-(--quiet)">
        Calendar not showing?{" "}
        <a className="link" href={`https://cal.com/${link}`}>
          Open it on Cal.com
        </a>
      </p>
    </div>
  );
}
