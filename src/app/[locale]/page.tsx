import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { ImageFrame } from "@/components/ImageFrame";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Markdown } from "@/components/Markdown";
import { BilingualHeading } from "@/components/signature/BilingualHeading";
import { getHome } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { publicImageExists } from "@/lib/assets";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const other: Locale = locale === "en" ? "zh" : "en";

  const { data, body } = getHome(locale);
  const otherHero = getHome(other).data.hero;
  const dict = await getDictionary(locale);
  const { hero, pillars } = data;
  // 只保留图片实际存在的幻灯片（缺图自动降级到单张 Hero 图）
  const slides = data.slides.filter((s) => publicImageExists(s.image));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
              {hero.eyebrow}
            </p>
            <BilingualHeading
              as="h1"
              size="hero"
              className="mt-5"
              primary={hero.heading}
              primaryLang={locale}
              secondary={otherHero.heading}
              secondaryLang={other}
            />
            <p className="mt-6 max-w-reading text-lg text-ink-soft">
              {hero.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              {hero.secondary && (
                <Button href={hero.secondary.href} variant="outline">
                  {hero.secondary.label}
                </Button>
              )}
            </div>
          </div>
          <div className="relative">
            {slides.length > 0 ? (
              <HeroSlideshow slides={slides} className="aspect-[4/3] w-full" />
            ) : (
              <ImageFrame
                src={hero.image}
                alt={hero.imageAlt ?? ""}
                className="aspect-[4/3] w-full"
              />
            )}
          </div>
        </Container>
      </section>

      {/* Mission */}
      <Section eyebrow={dict.labels.getInvolved}>
        <Markdown className="text-lg">{body}</Markdown>
      </Section>

      {/* Pillars */}
      <Section eyebrow="01 · 02 · 03" sunk>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.title} accent={p.accent}>
              <h3 className="font-display text-lg font-semibold text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-ink-soft">{p.body}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
