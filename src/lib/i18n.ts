import "server-only";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** 语言在切换器里显示的名字 */
export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** UI 界面字符串（导航、按钮、页脚等，非页面正文） */
const dictionaries = {
  en: () => import("@/i18n/dictionaries/en.json").then((m) => m.default),
  zh: () => import("@/i18n/dictionaries/zh.json").then((m) => m.default),
} as const;

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["en"]>>;

export const getDictionary = (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
