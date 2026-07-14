import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Markdown } from "@/components/Markdown";
import { getResources } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const { data, body } = getResources(locale);
  const otherTitle = getResources(other).data.title;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.resources}
        title={data.title}
        titleLang={locale}
        titleAlt={otherTitle}
        titleAltLang={other}
        intro={data.intro}
      />
      <Container className="py-16 lg:py-24">
        <Markdown>{body}</Markdown>
      </Container>
    </>
  );
}
