"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/image";
import { PortableText, PortableTextComponents } from "next-sanity";
import { formatRussianDate } from "../BlogClient";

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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content?: any[];
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-body text-base sm:text-lg text-pencil leading-relaxed mb-6">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink-dark mt-10 mb-4 leading-snug">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink-dark mt-8 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 p-6 md:p-7 bg-paper-dark border-l-4 border-ink-blue rounded-r-2xl font-body italic text-base sm:text-lg text-ink-dark">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="flex flex-col gap-3 my-6 pl-1">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="flex flex-col gap-3 my-6 pl-6 list-decimal">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3 text-base text-ink-dark font-medium">
        <span
          className="w-1.5 h-1.5 rounded-full bg-coral shrink-0 mt-2.5"
          aria-hidden="true"
        />
        <span className="leading-relaxed">{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="text-base text-ink-dark font-medium leading-relaxed">
        {children}
      </li>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value) return null;
      return (
        <div className="my-8 relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-line-blue/60 bg-paper-dark">
          <Image
            src={urlFor(value).width(1200).url()}
            alt={value.alt || ""}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      );
    },
  },
};

export function PostClient({ post }: { post: BlogPost }) {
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
                  {post.readTime || "5 мин"} чтения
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
            {post.image && (
              <div className="relative w-full aspect-[16/9] bg-paper-dark border border-line-blue/70 rounded-[28px] overflow-hidden flex items-center justify-center mb-10 p-6 sm:p-10">
                <div className="relative w-full h-full">
                  <Image
                    src={urlFor(post.image).width(1200).url()}
                    alt={post.title}
                    fill
                    sizes="(max-width: 992px) 100vw, 80vw"
                    className="object-contain dark-theme-image"
                    priority
                  />
                </div>
              </div>
            )}

            {/* ── Article Content ── */}
            <div className="prose max-w-none mb-12">
              <PortableText
                value={post.content || []}
                components={portableTextComponents}
              />
            </div>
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
