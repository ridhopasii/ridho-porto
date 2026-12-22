import { METADATA, pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const dynamic = "force-dynamic";


import { getPageContent, readPageContent } from "@/common/libs/page-content";
import Home from "@/modules/home";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const seo = pageMetadata(locale);
  const t = await getTranslations({ locale, namespace: "HomePage" });
  const content = await getPageContent("home", locale);

  return {
    title: `Portfolio`,
    description: readPageContent(
      content,
      "resume.paragraph_1",
      t("resume.paragraph_1"),
    ),
    alternates: seo.alternates,
    openGraph: {
      ...seo.openGraph,
      title: `${METADATA.creator} | Personal Website`,
      description: readPageContent(
        content,
        "resume.paragraph_1",
        t("resume.paragraph_1"),
      ),
      type: "website",
    },
  };
}

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  const content = await getPageContent("home", locale);
  return (
    <>
      <Home content={content} />
    </>
  );
};

export default HomePage;
