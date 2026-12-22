import { pageMetadata } from "@/common/constants/metadata";
import { getProfileData } from "@/services/profile";
import { CURATED_LINKS, CURATED_PROFILE } from "@/common/constants/curated";
import LinksClient from "./LinksClient";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: Props) {
  const { locale } = await params;
  return {
    ...pageMetadata(locale, "/links"),
    title: `Links`,
    description: "Kumpulan tautan sosial media dan portofolio saya.",
  };
}

export const revalidate = 60;

export default async function LinksPage({ params }: Props) {
  const { locale } = await params;
  const profile = await getProfileData();
  const links = CURATED_LINKS;

  const defaultProfile = CURATED_PROFILE;

  const finalProfile = profile || defaultProfile;

  return (
    <LinksClient
      profile={finalProfile}
      links={links}
      locale={locale}
    />
  );
}
