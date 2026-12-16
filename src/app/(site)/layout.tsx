import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Button } from "@/components/Button/Button";
import { CursorTrail } from "@/components/CursorTrail/CursorTrail";
import { Navigation } from "@/components/Navigation/Navigation";
import { PreviewBanner } from "@/app/_components/PreviewBanner";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Максим Гармаш — AI-автоматизація для медіа й команд",
  description: "Автоматизую рутину медіа й команд з AI-агентами.",
};

/**
 * Shared menu for the header and the footer: links go to pages, not to sections of the home page.
 * "Виступи" is hidden until that page exists.
 */
const navItems = [
  { label: "Роботи", href: "/work" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const footerLinkClass =
  "font-mono text-caption uppercase outline-ink hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>
        <div className="min-h-screen bg-grid">
          <PreviewBanner />
          <header className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-4 py-6">
            <Link
              href="/"
              className="flex items-center font-mono text-lead outline-ink focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              maxharmash
              <span aria-hidden="true" className="h-6 w-3 bg-accent motion-safe:animate-blink" />
            </Link>
            <div className="flex items-center gap-8">
              <Navigation items={navItems} />
              <div className="hidden md:block">
                <Button variant="secondary" href="/contact">
                  Написати
                </Button>
              </div>
            </div>
          </header>

          {/* Page change: the content crossfades (CSS ".page-fade" in globals.css); header and footer stay. */}
          <ViewTransition default="page-fade">
            <main className="mx-auto w-full max-w-page px-4 pb-section">{children}</main>
          </ViewTransition>

          <ScrollReveal>
            <footer>
              {/* Top rule, drawn on scroll. */}
              <span aria-hidden="true" data-scroll="line" className="block h-px bg-line" />
              {/* Logo, menu and copyright centred: stacked below md, one row from md. */}
              <div className="mx-auto flex w-full max-w-page flex-col items-center gap-6 px-4 py-8 text-center md:flex-row md:justify-center md:gap-8">
                <Link
                  data-scroll="text"
                  href="/"
                  className="flex items-center font-mono text-lead outline-ink focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  maxharmash
                  <span aria-hidden="true" className="h-6 w-3 bg-accent" />
                </Link>
                <nav aria-label="Навігація у футері">
                  <ul data-scroll="items" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className={footerLinkClass}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <p data-scroll="text" className="font-mono text-caption text-ink-muted">© 2026 maxharmash</p>
              </div>
            </footer>
          </ScrollReveal>
        </div>
        {/* Last in the body: over the page content (z auto), under the open mobile menu (z-10). */}
        <CursorTrail />
      </body>
    </html>
  );
}
