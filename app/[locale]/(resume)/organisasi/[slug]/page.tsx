import { pageMetadata } from "@/common/constants/metadata";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import { CURATED_ORGANIZATIONS } from "@/common/constants/curated";
import OrganizationDetail from "@/modules/resume/components/OrganizationDetail";
import DetailHeader from "@/modules/resume/components/DetailHeader";

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const data = CURATED_ORGANIZATIONS.find((item) => item.slug === slug);
  if (!data) return { ...pageMetadata(locale, `/organisasi/${encodeURIComponent(slug)}`), title: "Organization Not Found" };
  return { ...pageMetadata(locale, `/organisasi/${encodeURIComponent(slug)}`), title: `${data.role} at ${data.name} | Resume` };
}

export default async function OrganizationSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = CURATED_ORGANIZATIONS.find((item) => item.slug === slug);
  if (!data) notFound();
  return (
    <div className="mt-8">
      <DetailHeader title="Detail Organisasi" />
      <OrganizationDetail data={data as any} />
    </div>
  );
}
