import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageFrame } from "@/components/ImageFrame";
import { getNewsList } from "@/lib/content";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/format";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const items = getNewsList(locale);
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.nav.news}
        title={dict.nav.news}
        titleLang={locale}
      />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-10 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}/news/${item.slug}`}
              className="group flex flex-col"
            >
              <ImageFrame
                src={item.image}
                alt={item.imageAlt ?? ""}
                className="aspect-[16/9] w-full"
              />
              <div className="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-soft">
                <time dateTime={item.date}>
                  {formatDate(item.date, locale as Locale)}
                </time>
                {item.location && <span>· {item.location}</span>}
              </div>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink transition-colors group-hover:text-seal">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-ink-soft">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
