import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LandingPage } from "@/components/sections/LandingPage";
import { SERVICE_LINKS } from "@/lib/nav";
import { SERVICES, getService } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getService(slug);
  if (!data) return {};
  const path = `/services/${slug}/`;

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

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const data = getService(slug);
  if (!data) notFound();
  const path = `/services/${slug}`;

  return (
    <LandingPage
      data={data}
      path={path}
      crumbs={[
        { name: "Услуги", path: "/services" },
        { name: data.name, path },
      ]}
      related={{
        title: "Остальные",
        accent: "услуги",
        links: SERVICE_LINKS.filter((l) => l.href !== path),
      }}
    />
  );
}
