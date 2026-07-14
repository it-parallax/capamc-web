import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Markdown } from "@/components/Markdown";
import { getGive } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

export default async function GivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const { data, body } = getGive(locale);
  const otherTitle = getGive(other).data.title;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.give}
        title={data.title}
        titleLang={locale}
        titleAlt={otherTitle}
        titleAltLang={other}
        intro={data.intro}
      />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {data.methods.map((m) => (
            <Card key={m.title} accent={m.accent} className="flex flex-col">
              <h3 className="font-display text-lg font-semibold text-ink">
                {m.title}
              </h3>
              <p className="mt-3 flex-1 text-sm text-ink-soft">{m.body}</p>
              {m.cta && (
                <div className="mt-5">
                  <Button href={m.cta.href} variant="outline">
                    {m.cta.label}
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
        {body && (
          <div className="mt-16">
            <Markdown>{body}</Markdown>
          </div>
        )}
      </Container>
    </>
  );
}
