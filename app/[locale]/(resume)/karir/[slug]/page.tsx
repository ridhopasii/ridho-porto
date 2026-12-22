import { pageMetadata } from "@/common/constants/metadata";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import { CURATED_CAREERS } from "@/common/constants/curated";
import CareerDetail from "@/modules/resume/components/CareerDetail";
import DetailHeader from "@/modules/resume/components/DetailHeader";

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const data = CURATED_CAREERS.find((item) => item.slug === slug);
  if (!data) return { ...pageMetadata(locale, `/karir/${encodeURIComponent(slug)}`), title: "Career Not Found" };
  return { ...pageMetadata(locale, `/karir/${encodeURIComponent(slug)}`), title: `${data.position} at ${data.company} | Resume` };
}

export default async function CareerSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = CURATED_CAREERS.find((item) => item.slug === slug);
  if (!data) notFound();
  return (
    <div className="mt-8">
      <DetailHeader title="Detail Karir" />
      <CareerDetail data={data as any} />
    </div>
  );
}
