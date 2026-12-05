import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LandingPage } from "@/components/sections/LandingPage";
import { NICHE_LINKS } from "@/lib/nav";
import { NICHES, getNiche } from "@/lib/niches";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return NICHES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getNiche(slug);
  if (!data) return {};
  const path = `/for/${slug}/`;

  return {
    title: data.meta.title,
    description: data.meta.description,
    keywords: data.meta.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: data.meta.title,
      description: data.meta.description,
      url: path,
      type: "website",
      siteName: "traffic63",
      locale: "ru_RU",
    },
  };
}

export default async function NichePage({ params }: Props) {
  const { slug } = await params;
  const data = getNiche(slug);
  if (!data) notFound();
  const path = `/for/${slug}`;

  return (
    <LandingPage
      data={data}
      path={path}
      crumbs={[{ name: data.name, path }]}
      related={{
        title: "Работаем и с",
        accent: "другими отраслями",
        links: NICHE_LINKS.filter((l) => l.href !== path),
      }}
    />
  );
}
