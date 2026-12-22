import { pageMetadata } from "@/common/constants/metadata";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import { CURATED_EDUCATION } from "@/common/constants/curated";
import EducationDetail from "@/modules/resume/components/EducationDetail";
import DetailHeader from "@/modules/resume/components/DetailHeader";

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const data = CURATED_EDUCATION.find((item) => item.slug === slug);
  if (!data) return { ...pageMetadata(locale, `/pendidikan/${encodeURIComponent(slug)}`), title: "Education Not Found" };
  return { ...pageMetadata(locale, `/pendidikan/${encodeURIComponent(slug)}`), title: `${data.degree} at ${data.school} | Resume` };
}

export default async function EducationSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = CURATED_EDUCATION.find((item) => item.slug === slug);
  if (!data) notFound();
  return (
    <div className="mt-8">
      <DetailHeader title="Detail Pendidikan" />
      <EducationDetail data={data as any} />
    </div>
  );
}
