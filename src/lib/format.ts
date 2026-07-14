import type { Locale } from "@/lib/i18n";

const localeTag: Record<Locale, string> = {
  en: "en-US",
  zh: "zh-CN",
};

/** 按语言格式化 ISO 日期（YYYY-MM-DD）。 */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(localeTag[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
