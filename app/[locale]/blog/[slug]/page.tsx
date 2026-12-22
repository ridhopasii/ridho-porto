import { METADATA, pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@/common/components/elements/Container";
import PageHeading from "@/common/components/elements/PageHeading";
import BlogDetail from "@/modules/blog/components/BlogDetail";
import { getArticleBySlug } from "@/services/blog";

interface BlogDetailPageProps {
  params: Promise<{ slug: string; locale: string; }>;
}

export const generateMetadata = async ({
  params,
}: BlogDetailPageProps): Promise<Metadata> => {
  const { slug, locale } = await params;
  const seo = pageMetadata(locale, `/blog/${encodeURIComponent(slug)}`);
  const article = await getArticleBySlug(slug);

  if (!article || !article.published) {
    return {
      title: `Article Not Found`,
    };
  }

  return {
    title: article.title,
    description: article.excerpt || article.title,
    alternates: seo.alternates,
    openGraph: {
      ...seo.openGraph,
      images: article.imageUrl ? [article.imageUrl] : [],
      type: "article",
      authors: [METADATA.creator],
    },
    keywords: `${article.title}, ${article.tags}`,
  };
};

const BlogDetailPage = async ({ params }: BlogDetailPageProps) => {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article || !article.published) {
    notFound();
  }

  return (
    <Container data-aos="fade-up">
      <BlogDetail article={article} />
    </Container>
  );
};

export default BlogDetailPage;
