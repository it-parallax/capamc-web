"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

type HeaderDict = {
  org: { short: string; name: string };
  nav: Record<string, string>;
  actions: Record<string, string>;
};

const NAV = ["about", "clubs", "awards", "news", "resources"] as const;

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: HeaderDict;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const base = `/${locale}`;
  const other: Locale = locale === "en" ? "zh" : "en";
  const switchHref = pathname.replace(/^\/(en|zh)/, `/${other}`);
  const isActive = (href: string) =>
    href === base ? pathname === base : pathname.startsWith(href);

  const links = NAV.map((key) => ({
    key,
    label: dict.nav[key],
    href: `${base}/${key}`,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={base}
          className="flex items-center"
          aria-label={dict.org.name}
        >
          <Logo className="h-12" priority />
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className={cn(
                "text-sm transition-colors hover:text-seal",
                isActive(l.href)
                  ? "font-medium text-seal"
                  : "text-ink-soft",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={other}
            className="rounded-pill border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            {dict.actions.switchLang}
          </Link>
          <Link
            href={`${base}/give`}
            className="hidden rounded-pill bg-seal px-4 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-seal-deep sm:inline-flex"
          >
            {dict.actions.donate}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? dict.actions.close : dict.actions.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line lg:hidden"
          >
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </Container>

      {/* 移动端菜单 */}
      {open && (
        <nav
          className="border-t border-line bg-paper lg:hidden"
          aria-label="Mobile"
        >
          <Container className="flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "py-2 text-sm",
                  isActive(l.href) ? "font-medium text-seal" : "text-ink",
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={`${base}/give`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-pill bg-seal px-4 py-2 text-sm font-medium text-paper"
            >
              {dict.actions.donate}
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
