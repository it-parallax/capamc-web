import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import type { Locale } from "@/lib/i18n";

const CONTENT_DIR = path.join(process.cwd(), "content");

/* ------------------------------------------------------------------ *
 * 通用片段
 * ------------------------------------------------------------------ */
const linkSchema = z.object({
  label: z.string(),
  href: z.string(),
});
export type LinkItem = z.infer<typeof linkSchema>;

const accent = z.enum(["seal", "jade", "gold"]);

/* ------------------------------------------------------------------ *
 * 各页 schema（frontmatter + 可选正文 markdown）
 * ------------------------------------------------------------------ */
const homeSchema = z.object({
  hero: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    intro: z.string(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
  slides: z
    .array(
      z.object({
        title: z.string(),
        image: z.string(),
        imageAlt: z.string().optional(),
      }),
    )
    .default([]),
  pillars: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        accent: accent.default("seal"),
      }),
    )
    .default([]),
});

const proseSchema = z.object({
  title: z.string(),
  intro: z.string().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
});

const giveSchema = proseSchema.extend({
  methods: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        cta: linkSchema.optional(),
        accent: accent.default("seal"),
      }),
    )
    .default([]),
});

const clubsSchema = z.object({
  title: z.string(),
  intro: z.string().optional(),
  items: z.array(
    z.object({
      name: z.string(),
      category: z.string().optional(),
      description: z.string(),
      image: z.string().optional(),
      contact: z.string().optional(),
      link: z.string().optional(),
    }),
  ),
});

const awardsSchema = z.object({
  title: z.string(),
  intro: z.string().optional(),
  items: z.array(
    z.object({
      name: z.string(),
      type: z.string().optional(),
      description: z.string(),
      deadline: z.string().optional(),
      link: linkSchema.optional(),
    }),
  ),
});

const newsFrontSchema = z.object({
  title: z.string(),
  date: z.string(),
  location: z.string().optional(),
  excerpt: z.string(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
});

/* ------------------------------------------------------------------ *
 * 读取工具
 * ------------------------------------------------------------------ */
function readMarkdown<T>(locale: Locale, file: string, schema: z.ZodType<T>) {
  const full = path.join(CONTENT_DIR, locale, file);
  const raw = fs.readFileSync(full, "utf8");
  const { data, content } = matter(raw);
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `内容校验失败 ${locale}/${file}:\n${z.prettifyError(parsed.error)}`,
    );
  }
  return { data: parsed.data, body: content.trim() };
}

function readYaml<T>(locale: Locale, file: string, schema: z.ZodType<T>): T {
  const full = path.join(CONTENT_DIR, locale, file);
  const raw = parseYaml(fs.readFileSync(full, "utf8"));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `内容校验失败 ${locale}/${file}:\n${z.prettifyError(parsed.error)}`,
    );
  }
  return parsed.data;
}

/* ------------------------------------------------------------------ *
 * 对外加载器（页面组件只消费类型化结果）
 * ------------------------------------------------------------------ */
export const getHome = (locale: Locale) =>
  readMarkdown(locale, "home.md", homeSchema);
export const getAbout = (locale: Locale) =>
  readMarkdown(locale, "about.md", proseSchema);
export const getResources = (locale: Locale) =>
  readMarkdown(locale, "resources.md", proseSchema);
export const getGive = (locale: Locale) =>
  readMarkdown(locale, "give.md", giveSchema);
export const getClubs = (locale: Locale) =>
  readYaml(locale, "clubs.yaml", clubsSchema);
export const getAwards = (locale: Locale) =>
  readYaml(locale, "awards.yaml", awardsSchema);

export type NewsItem = z.infer<typeof newsFrontSchema> & {
  slug: string;
  body: string;
};

export function getNewsSlugs(locale: Locale): string[] {
  const dir = path.join(CONTENT_DIR, locale, "news");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getNewsItem(locale: Locale, slug: string): NewsItem {
  const { data, body } = readMarkdown(
    locale,
    path.join("news", `${slug}.md`),
    newsFrontSchema,
  );
  return { ...data, slug, body };
}

export function getNewsList(locale: Locale): NewsItem[] {
  return getNewsSlugs(locale)
    .map((slug) => getNewsItem(locale, slug))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
