import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/Button";
import { getAwards } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

export default async function AwardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const data = getAwards(locale);
  const otherTitle = getAwards(other).title;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.awards}
        title={data.title}
        titleLang={locale}
        titleAlt={otherTitle}
        titleAltLang={other}
        intro={data.intro}
      />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-10">
          {data.items.map((award) => (
            <article
              key={award.name}
              className="grid gap-4 border-l-2 border-seal pl-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10"
            >
              <div>
                {award.type && (
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                    {award.type}
                  </span>
                )}
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {award.name}
                </h2>
                {award.deadline && (
                  <p className="mt-3 inline-block rounded-pill bg-gold/15 px-3 py-1 text-sm text-gold">
                    {award.deadline}
                  </p>
                )}
              </div>
              <div>
                <p className="text-ink-soft">{award.description}</p>
                {award.link && (
                  <div className="mt-4">
                    <Button href={award.link.href} variant="outline">
                      {award.link.label}
                    </Button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </>
  );
}
