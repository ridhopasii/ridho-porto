import { pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import Container from "@/common/components/elements/Container";
import PageHeading from "@/common/components/elements/PageHeading";
import SocialMedia from "@/modules/social-media/SocialMedia";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SocialMediaPage" });

  return {
    ...pageMetadata(locale, "/social-media"),
    title: t("title"),
    description: t("description"),
  };
}

const SocialMediaPage = async ({ params }: Props) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SocialMediaPage" });

  return (
    <Container data-aos="fade-up">
      <PageHeading title={t("title")} description={t("description")} />
      <SocialMedia />
    </Container>
  );
};

export default SocialMediaPage;
