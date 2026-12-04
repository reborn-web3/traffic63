import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import Link from "next/link";
import type { Post } from "@/lib/blog";
import { formatRussianDate } from "../BlogClient";

export function PostClient({ post }: { post: Post }) {
  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip font-body">
      <Header />

      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto px-5 md:px-10 max-w-4xl">
          {/* ── Back button ── */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-pencil hover:text-coral transition-colors font-body text-xs sm:text-sm font-bold group"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Назад к статьям</span>
            </Link>
          </div>

          <article>
            {/* ── Article Header ── */}
            <div className="mb-10">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-heading text-[11px] font-bold text-ink-blue bg-ink-blue/10 px-3 py-1 rounded-full">
                  {post.category || "Блог"}
                </span>
                <span className="text-sm text-pencil font-medium">
                  {post.date ? (
                    <time dateTime={post.date}>{formatRussianDate(post.date)}</time>
                  ) : null}
                  {post.date ? " • " : ""}
                  {post.readingTime} мин чтения
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] text-ink-dark tracking-tight mb-7">
                {post.title}
              </h1>

              <div className="flex items-center gap-3.5 border-y border-line-blue/70 py-4">
                <div className="w-10 h-10 rounded-full bg-ink-blue/10 flex items-center justify-center font-heading text-xs font-extrabold text-ink-blue select-none">
                  {post.author ? post.author.slice(0, 1) : "T"}
                </div>
                <div>
                  <span className="block text-sm font-bold text-ink-dark leading-none">
                    {post.author || "Команда traffic63"}
                  </span>
                  <span className="text-xs text-pencil mt-1 block">
                    Редакция traffic63
                  </span>
                </div>
              </div>
            </div>

            {/* ── Featured Image ── */}
            {post.cover && (
              <div className="relative w-full aspect-[16/9] bg-paper-dark border border-line-blue/70 rounded-[28px] overflow-hidden flex items-center justify-center mb-10 p-6 sm:p-10">
                <div className="relative w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt={post.title}
                    width={1200}
                    height={675}
                    fetchPriority="high"
                    className="absolute inset-0 w-full h-full object-contain dark-theme-image"
                  />
                </div>
              </div>
            )}

            {/* ── Article Content ── */}
            {/* HTML собран при сборке из content/blog/<slug>.md (lib/blog.ts: без сырого HTML, ссылки проверены) */}
            <div
              className="article-body max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </article>

          <div className="border-t border-line-blue/70 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-pencil hover:text-coral transition-colors font-body text-sm font-bold group"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Ко всем статьям</span>
            </Link>
          </div>
        </div>
      </main>

      <CTASection />
      <Footer />
    </div>
  );
}
