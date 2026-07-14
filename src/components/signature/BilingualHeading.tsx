import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

const fontFor = (lang: Locale) =>
  lang === "zh" ? "font-cjk-serif" : "font-display";

/**
 * 双语并置标题（signature 元素）——「跨文化桥梁」的视觉表达。
 * 当前语言为主（大字），另一语言为辅（同等地位、次级字号）。
 * 两个字串分别来自各自语言的内容文件，无需重复维护。
 */
export function BilingualHeading({
  primary,
  primaryLang,
  secondary,
  secondaryLang,
  as: Tag = "h2",
  size = "section",
  className,
}: {
  primary: string;
  primaryLang: Locale;
  secondary?: string;
  secondaryLang?: Locale;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section";
  className?: string;
}) {
  return (
    <Tag className={cn("text-balance", className)}>
      <span
        lang={primaryLang}
        className={cn(
          fontFor(primaryLang),
          "block font-semibold tracking-tight text-ink",
          size === "hero"
            ? "text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
            : "text-2xl leading-tight sm:text-3xl",
        )}
      >
        {primary}
      </span>
      {secondary && secondaryLang && (
        <span
          lang={secondaryLang}
          className={cn(
            fontFor(secondaryLang),
            "mt-2 block font-normal text-ink-soft",
            size === "hero" ? "text-xl sm:text-2xl" : "text-base sm:text-lg",
          )}
        >
          {secondary}
        </span>
      )}
    </Tag>
  );
}
