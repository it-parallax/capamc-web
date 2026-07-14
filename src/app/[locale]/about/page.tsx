import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageFrame } from "@/components/ImageFrame";
import { Markdown } from "@/components/Markdown";
import { getAbout } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const { data, body } = getAbout(locale);
  const otherTitle = getAbout(other).data.title;
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.about}
        title={data.title}
        titleLang={locale}
        titleAlt={otherTitle}
        titleAltLang={other}
        intro={data.intro}
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_0.7fr] lg:py-24">
        <Markdown>{body}</Markdown>
        <div>
          <ImageFrame
            src={data.image}
            alt={data.imageAlt ?? ""}
            className="aspect-[3/4] w-full"
          />
        </div>
      </Container>
    </>
  );
}
