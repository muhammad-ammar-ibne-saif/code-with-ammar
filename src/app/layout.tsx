import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { FlameCurtain } from "@/components/flame-curtain";
import { Footer } from "@/components/footer";
import { Motion, motionScript } from "@/components/motion";
import { Menu } from "@/components/menu";
import { WhatsAppButton } from "@/components/whatsapp";
import { site } from "@/content/site";
import "@/styles/globals.css";
import logo from "../../brand/logo-portrait.svg";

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
    <html lang="en" className={`${headline.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <Motion />
        <a href="#main" className="sr-only z-50 bg-(--flame) px-4 py-3 text-(--velvet) focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <header className="velvet bar">
          <div className="wrap bar-row">
            <Link href="/" className="brand">
              <Image src={logo} alt="" unoptimized preload />
              Ammar
            </Link>
            <Menu />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <FlameCurtain />
      </body>
    </html>
  );
}
