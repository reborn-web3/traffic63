// Блог: статьи — Markdown-файлы в content/blog/<slug>.md.
// Модуль работает только при сборке (next build): читает файлы, отбрасывает черновики
// и статьи с датой в будущем, превращает Markdown в HTML.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
const SITE_TIME_ZONE = "Europe/Samara";

export const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/** slug-заглушка для пустого блога, см. app/blog/[slug]/page.tsx и scripts/postbuild.mjs */
export const EMPTY_BLOG_PLACEHOLDER = "__empty__";

/** slug = имя файла: латиница в нижнем регистре, цифры, дефисы. */
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Слов в минуту для расчёта времени чтения. */
const WORDS_PER_MINUTE = 180;

export type PostMeta = {
  slug: string;
  title: string;
  /** Дата публикации, YYYY-MM-DD */
  date: string;
  excerpt: string;
  cover?: string;
  category?: string;
  author?: string;
  /** Заголовок для <title>; если пуст — title */
  seoTitle?: string;
  /** Время чтения, минуты */
  readingTime: number;
};

export type Post = PostMeta & { html: string };

type Frontmatter = {
  title?: unknown;
  date?: unknown;
  excerpt?: unknown;
  cover?: unknown;
  category?: unknown;
  author?: unknown;
  draft?: unknown;
  seoTitle?: unknown;
};

function str(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

/** YAML-дату `2026-12-04` gray-matter отдаёт как Date (полночь UTC), строку — как строку. */
function toIsoDate(value: unknown, file: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value.trim())) {
    return value.trim().slice(0, 10);
  }
  throw new Error(`${file}: поле date обязательно, формат YYYY-MM-DD`);
}

/** Сегодняшняя дата в часовом поясе сайта, YYYY-MM-DD. */
export function todayInSiteZone(now: Date = new Date()): string {
  // Локаль en-CA форматирует дату как YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function readingTime(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\[\]()!|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

// ---------------------------------------------------------------------------
// Markdown → HTML
//
// Политика контента (platform/SECURITY.md, «Сайты»): Markdown без сырого HTML,
// без javascript:/data:/vbscript: ссылок, без SVG.
// - Сырой HTML: remark-rehype без allowDangerousHtml выбрасывает его из документа.
// - Ссылки: разрешены только http(s):, mailto:, tel:, якоря и пути без схемы.
// - Картинки: только свои файлы (/blog/...) или https://, и не SVG.

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

/** Браузер выбрасывает из URL пробелы и управляющие символы — «java<TAB>script:» тоже опасен. */
function normalizeUrl(url: string): string {
  return url.replace(/[\u0000- \u007f]/g, "");
}

/** Ссылка: схема из белого списка или вовсе без схемы (относительный путь, #якорь). */
export function isSafeHref(url: string): boolean {
  const value = normalizeUrl(url);
  return /^(?:https?:|mailto:|tel:)/i.test(value) || !/^[^/?#]*:/.test(value);
}

/** Картинка: свой файл (/путь, но не //чужой-хост) или https://; SVG запрещён. */
export function isSafeImageSrc(url: string): boolean {
  const value = normalizeUrl(url);
  const allowed = /^\/(?![/\\])/.test(value) || /^https:\/\//i.test(value);
  const isSvg = /\.svgz?(?:[?#]|$)/i.test(value);
  return allowed && !isSvg;
}

function rehypeSafeContent() {
  const walk = (node: HastNode) => {
    if (node.type === "element" && node.properties) {
      const props = node.properties;
      if (typeof props.href === "string" && !isSafeHref(props.href)) delete props.href;
      if (node.tagName === "img") {
        if (typeof props.src !== "string" || !isSafeImageSrc(props.src)) delete props.src;
        props.loading = "lazy";
        props.decoding = "async";
      } else if (props.src !== undefined) {
        delete props.src;
      }
      // Внешние ссылки — в новой вкладке и без передачи window.opener.
      if (node.tagName === "a" && typeof props.href === "string" && /^https?:/i.test(props.href)) {
        props.target = "_blank";
        props.rel = ["noopener", "noreferrer"];
      }
    }
    node.children?.forEach(walk);
  };
  return (tree: HastNode) => walk(tree);
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype) // allowDangerousHtml не включаем: сырой HTML отбрасывается
  .use(rehypeSafeContent)
  .use(rehypeStringify);

export async function markdownToHtml(markdown: string): Promise<string> {
  return String(await processor.process(markdown));
}

// ---------------------------------------------------------------------------
// Чтение статей

type ParsedFile = { meta: PostMeta; draft: boolean; content: string };

function parseFile(fileName: string, dir: string): ParsedFile {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG_RE.test(slug)) {
    throw new Error(
      `content/blog/${fileName}: имя файла — slug статьи, только a-z, 0-9 и дефис`,
    );
  }
  const source = fs.readFileSync(path.join(dir, fileName), "utf8");
  const { data, content } = matter(source);
  const fm = data as Frontmatter;
  const title = str(fm.title);
  if (!title) throw new Error(`content/blog/${fileName}: поле title обязательно`);

  return {
    draft: fm.draft === true,
    content,
    meta: {
      slug,
      title,
      date: toIsoDate(fm.date, `content/blog/${fileName}`),
      excerpt: str(fm.excerpt) ?? "",
      cover: safeCover(str(fm.cover), fileName),
      category: str(fm.category),
      author: str(fm.author),
      seoTitle: str(fm.seoTitle),
      readingTime: readingTime(content),
    },
  };
}

function safeCover(cover: string | undefined, fileName: string): string | undefined {
  if (cover && !isSafeImageSrc(cover)) {
    console.warn(`content/blog/${fileName}: обложка ${cover} пропущена — нужен /путь или https://, не SVG`);
    return undefined;
  }
  return cover;
}

function isPublished(file: ParsedFile, today: string): boolean {
  return !file.draft && file.meta.date <= today;
}

function readPublished(dir: string = BLOG_DIR, now: Date = new Date()): ParsedFile[] {
  if (!fs.existsSync(dir)) return [];
  const today = todayInSiteZone(now);
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => parseFile(name, dir))
    .filter((file) => isPublished(file, today))
    .sort((a, b) =>
      a.meta.date === b.meta.date
        ? a.meta.slug.localeCompare(b.meta.slug)
        : a.meta.date < b.meta.date
          ? 1
          : -1,
    );
}

/** Опубликованные статьи, новые сверху. */
export function getAllPosts(dir?: string, now?: Date): PostMeta[] {
  return readPublished(dir, now).map((file) => file.meta);
}

/** Опубликованная статья с HTML или null (черновик, будущая дата, нет файла). */
export async function getPost(slug: string, dir?: string, now?: Date): Promise<Post | null> {
  const file = readPublished(dir, now).find((f) => f.meta.slug === slug);
  if (!file) return null;
  return { ...file.meta, html: await markdownToHtml(file.content) };
}

/** Дата для людей: «4 декабря 2026». */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${isoDate}T00:00:00Z`))
    .replace(/\s*г\.$/, "");
}
