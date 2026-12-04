import { PostClient } from "./PostClient";
import { notFound } from "next/navigation";
import { getArticleJsonLd } from "@/lib/jsonld";
import { getAllPosts, getPost } from "@/lib/blog";

// Статьи — content/blog/<slug>.md, собираются при `next build`. Новых slug после сборки нет.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Статья не найдена — traffic63",
    };
  }

  const title = post.seoTitle ?? post.title;

  return {
    title: `${title} — traffic63`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}/`,
    },
    openGraph: {
      title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${slug}/`,
      publishedTime: post.date,
      authors: post.author ? [post.author] : ["traffic63 Team"],
      images: post.cover ? [{ url: post.cover, alt: post.title }] : [],
      siteName: "traffic63",
      locale: "ru_RU",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: post.cover ? [post.cover] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = getArticleJsonLd({
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    imageUrl: post.cover ? `https://traffic63.ru${post.cover}` : undefined,
    url: `https://traffic63.ru/blog/${slug}/`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostClient post={post} />
    </>
  );
}
