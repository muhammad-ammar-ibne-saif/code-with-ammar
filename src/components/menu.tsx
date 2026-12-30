"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { Flame } from "@/components/marks";
import { nav } from "@/content/site";

/** The flame marks the page you are on and travels to the next one. */
export function Menu() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="menu">
      {nav.map((item) => {
        const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
            {current && (
              <ViewTransition name="flame" share="flame-travel">
                <Flame className="lit" />
              </ViewTransition>
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
