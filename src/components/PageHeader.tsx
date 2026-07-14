import { Container } from "@/components/Container";
import { BilingualHeading } from "@/components/signature/BilingualHeading";
import type { Locale } from "@/lib/i18n";

/** 内页页眉：mono eyebrow + 双语标题 + 引言。 */
export function PageHeader({
  eyebrow,
  title,
  titleLang,
  titleAlt,
  titleAltLang,
  intro,
}: {
  eyebrow: string;
  title: string;
  titleLang: Locale;
  titleAlt?: string;
  titleAltLang?: Locale;
  intro?: string;
}) {
  return (
    <section className="border-b border-line bg-paper-sunk">
      <Container className="py-14 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
          {eyebrow}
        </p>
        <BilingualHeading
          as="h1"
          size="hero"
          className="mt-4"
          primary={title}
          primaryLang={titleLang}
          secondary={titleAlt}
          secondaryLang={titleAltLang}
        />
        {intro && (
          <p className="mt-5 max-w-reading text-lg text-ink-soft">{intro}</p>
        )}
      </Container>
    </section>
  );
}
