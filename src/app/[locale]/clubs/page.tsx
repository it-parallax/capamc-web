import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { getClubs } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

const accents = ["seal", "jade", "gold"] as const;

export default async function ClubsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const data = getClubs(locale);
  const otherTitle = getClubs(other).title;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.clubs}
        title={data.title}
        titleLang={locale}
        titleAlt={otherTitle}
        titleAltLang={other}
        intro={data.intro}
      />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((club, i) => {
            const body = (
              <>
                {club.category && (
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft">
                    {club.category}
                  </span>
                )}
                <h3 className="mt-2 font-display text-base font-semibold text-ink">
                  {club.name}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{club.description}</p>
                {club.link && (
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-seal transition-colors group-hover:text-seal-deep">
                    {dict.actions.visitSite}
                    <span aria-hidden="true">↗</span>
                  </span>
                )}
              </>
            );
            const accent = accents[i % accents.length];
            return club.link ? (
              <a
                key={club.name}
                href={club.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card accent={accent} className="h-full">
                  {body}
                </Card>
              </a>
            ) : (
              <Card key={club.name} accent={accent} className="h-full">
                {body}
              </Card>
            );
          })}
        </div>
      </Container>
    </>
  );
}
