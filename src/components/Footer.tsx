import Link from "next/link";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

type FooterDict = {
  org: { short: string; name: string };
  nav: Record<string, string>;
  labels: Record<string, string>;
  footer: { tagline: string; rights: string };
};

const NAV = ["about", "clubs", "awards", "news", "resources", "give"] as const;

export function Footer({ locale, dict }: { locale: Locale; dict: FooterDict }) {
  const base = `/${locale}`;
  return (
    <footer className="mt-auto border-t border-line bg-paper-sunk">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr]">
        <div>
          <Logo className="h-20" />
          <p
            lang={locale}
            className={cn(
              "mt-4 max-w-reading text-sm text-ink-soft",
              locale === "zh" && "font-cjk-sans",
            )}
          >
            {dict.org.name} · {dict.footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
            {dict.labels.quickLinks}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
            {NAV.map((key) => (
              <li key={key}>
                <Link
                  href={`${base}/${key}`}
                  className="text-sm text-ink transition-colors hover:text-seal"
                >
                  {dict.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="border-t border-line py-6">
        <p className="text-xs text-ink-soft">
          © {new Date().getFullYear()} {dict.org.name}. {dict.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
