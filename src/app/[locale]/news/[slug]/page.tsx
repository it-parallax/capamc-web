import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { ImageFrame } from "@/components/ImageFrame";
import { Markdown } from "@/components/Markdown";
import { getNewsItem, getNewsSlugs } from "@/lib/content";
import { getDictionary, hasLocale, locales, type Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const slug of getNewsSlugs(locale)) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export default async function NewsItemPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  if (!getNewsSlugs(locale).includes(slug)) notFound();

  const item = getNewsItem(locale, slug);
  const dict = await getDictionary(locale);

  return (
    <article className="py-14 lg:py-20">
      <Container>
        <Link
          href={`/${locale}/news`}
          className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-seal"
        >
          ← {dict.nav.news}
        </Link>
        <div className="mt-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">
          <time dateTime={item.date}>
            {formatDate(item.date, locale as Locale)}
          </time>
          {item.location && <span>· {item.location}</span>}
        </div>
        <h1 className="mt-3 max-w-reading font-display text-3xl font-semibold text-ink sm:text-4xl">
          {item.title}
        </h1>
      </Container>
      {item.image && (
        <Container className="mt-10">
          <ImageFrame
            src={item.image}
            alt={item.imageAlt ?? ""}
            className="aspect-[21/9] w-full"
          />
        </Container>
      )}
      <Container className="mt-10">
        <Markdown>{item.body}</Markdown>
      </Container>
    </article>
  );
}
