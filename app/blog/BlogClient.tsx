"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/image";

interface BlogPost {
  slug: { current: string };
  title: string;
  excerpt?: string;
  date?: string;
  readTime?: string;
  category?: string;
  author?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
}

export function formatRussianDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return date
    .toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .replace(" г.", "");
}

export function BlogClient({ posts }: { posts: BlogPost[] }) {
  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip font-body">
      <Header />

      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto px-5 md:px-10 max-w-6xl">
          {/* ── Page Header ── */}
          <div className="max-w-3xl mb-12 md:mb-14 text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-ink-dark tracking-tight mb-4">
              Наш{" "}
              <span className="font-editorial italic text-coral font-medium">
                блог
              </span>
            </h1>

            <p className="font-body text-base sm:text-lg text-pencil leading-relaxed max-w-2xl">
              Практические разборы, кейсы по рекламе, SMM, созданию сайтов и автоматизации общения с клиентами.
            </p>
          </div>

          {/* ── FEATURED POST ── */}
          {featuredPost && (
            <div className="mb-12 md:mb-16">
              <Link
                href={`/blog/${featuredPost.slug.current}`}
                className="group flex flex-col lg:flex-row bg-paper-dark/60 dark:bg-paper-dark border border-line-blue rounded-[28px] overflow-hidden hover:shadow-md hover:border-pencil/40 transition-all duration-200"
              >
                <div className="p-7 md:p-10 lg:w-3/5 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span className="font-heading text-[11px] font-bold text-ink-blue bg-ink-blue/10 px-3 py-1 rounded-full">
                        {featuredPost.category || "Статья"}
                      </span>
                      <span className="text-xs text-pencil font-medium">
                        {formatRussianDate(featuredPost.date || "")} •{" "}
                        {featuredPost.readTime || "5 мин"} чтения
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink-dark leading-snug group-hover:text-coral transition-colors duration-200 mb-4">
                      {featuredPost.title}
                    </h2>

                    <p className="font-body text-pencil text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-line-blue/60 pt-5">
                    <span className="text-xs text-pencil font-semibold">
                      {featuredPost.author || "Команда traffic63"}
                    </span>
                    <div className="inline-flex items-center gap-2 text-ink-blue font-bold text-xs sm:text-sm group-hover:text-coral transition-colors">
                      <span>Читать статью</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/5 min-h-[240px] bg-paper-dark border-t lg:border-t-0 lg:border-l border-line-blue/70 flex items-center justify-center p-8 overflow-hidden">
                  <div className="relative w-44 h-44 sm:w-52 sm:h-52 transition-transform duration-300 group-hover:scale-105">
                    {featuredPost.image ? (
                      <Image
                        src={urlFor(featuredPost.image).width(400).url()}
                        alt={featuredPost.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-contain dark-theme-image"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-line-blue/20 rounded-2xl" />
                    )}
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* ── REGULAR POSTS GRID ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {regularPosts.map((post) => (
              <Link
                key={post.slug.current}
                href={`/blog/${post.slug.current}`}
                className="group w-full bg-paper-dark/50 dark:bg-paper-dark border border-line-blue rounded-[26px] p-7 md:p-8 flex flex-col justify-between text-left hover:shadow-md hover:border-pencil/40 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-heading text-[11px] font-bold text-ink-blue bg-ink-blue/10 px-2.5 py-0.5 rounded-full">
                      {post.category || "Блог"}
                    </span>
                    <span className="text-xs text-pencil font-medium">
                      {formatRussianDate(post.date || "")} • {post.readTime || "5 мин"}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl md:text-2xl font-extrabold text-ink-dark leading-snug group-hover:text-coral transition-colors duration-200 mb-3">
                    {post.title}
                  </h3>

                  <p className="font-body text-pencil text-sm leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="border-t border-line-blue/60 pt-4 flex items-center justify-between gap-4 mt-auto">
                  <span className="text-xs text-pencil font-semibold">
                    {post.author || "Команда traffic63"}
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-ink-blue font-bold text-xs group-hover:text-coral transition-colors">
                    <span>Читать</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <CTASection />
      <Footer />
    </div>
  );
}
