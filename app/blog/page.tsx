import { getAllPosts } from "@/lib/blog";
import { BlogClient } from "./BlogClient";
import { getBlogJsonLd } from "@/lib/jsonld";

export const metadata = {
  title: "Блог — traffic63",
  description: "Делимся практическим опытом, кейсами автоматизации и секретами performance-маркетинга. Всё, что помогает вашему бизнесу расти быстрее.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    title: "Блог — traffic63",
    description: "Делимся практическим опытом, кейсами автоматизации и секретами performance-маркетинга.",
    url: "/blog/",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogJsonLd()) }}
      />
      <BlogClient posts={posts} />
    </>
  );
}
