import { METADATA, pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@/common/components/elements/Container";
import PublicationDetail from "@/modules/blog/components/PublicationDetail";
import { getPublicationBySlug } from "@/services/achievements";

interface PublicationDetailPageProps {
  params: Promise<{ slug: string; locale: string; }>;
}

export const generateMetadata = async ({
  params,
}: PublicationDetailPageProps): Promise<Metadata> => {
  const { slug, locale } = await params;
  const seo = pageMetadata(locale, `/blog/publikasi/${encodeURIComponent(slug)}`);
  const publication = await getPublicationBySlug(slug);

  if (!publication || (publication.showOnHome === false)) {
    return {
      title: `Publication Not Found`,
    };
  }

  return {
    title: publication.title,
    description: publication.description || publication.title,
    alternates: seo.alternates,
    openGraph: {
      ...seo.openGraph,
      images: publication.imageUrl ? [publication.imageUrl] : [],
      type: "article",
      authors: [METADATA.creator],
    },
    keywords: `${publication.title}, ${publication.tags}`,
  };
};

const PublicationDetailPage = async ({ params }: PublicationDetailPageProps) => {
  const { slug } = await params;
  const publication = await getPublicationBySlug(slug);

  if (!publication || (publication.showOnHome === false)) {
    notFound();
  }

  return (
    <Container data-aos="fade-up">
      <PublicationDetail publication={publication} />
    </Container>
  );
};

export default PublicationDetailPage;
