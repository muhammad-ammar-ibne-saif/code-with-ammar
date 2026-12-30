"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/content/leadership";

export function PhotoLoop({ photos }: { photos: Photo[] }) {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {photos.map((photo) => (
        <li key={photo.alt}>
          <Image src={photo.src} alt={hidden ? "" : photo.alt} sizes="(min-width: 60rem) 34rem, 70vw" />
          <p>{photo.caption}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <div>
      <div className="loop" data-paused={paused} role="region" aria-label="Event photos" tabIndex={0}>
        <div className="loop-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="wrap loop-toggle mt-5">
        <button type="button" className="link min-h-11 cursor-pointer font-medium" onClick={() => setPaused(!paused)}>
          {paused ? "Play photos" : "Pause photos"}
        </button>
      </div>
    </div>
  );
}
