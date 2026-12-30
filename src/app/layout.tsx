import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Mark } from "@/components/marks";
import { Menu } from "@/components/menu";
import { site } from "@/content/site";
import "@/styles/globals.css";

const headline = Funnel_Display({ subsets: ["latin"], variable: "--font-headline" });
const text = Funnel_Sans({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Ammar Ibne Saif" },
  description: site.description,
  openGraph: { type: "website", siteName: "Ammar Ibne Saif" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2b0d18" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headline.variable} ${text.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 bg-(--flame) px-4 py-3 text-(--velvet) focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <header className="velvet bar">
          <div className="wrap bar-row">
            <Link href="/" className="brand">
              <Mark />
              Ammar
            </Link>
            <Menu />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
