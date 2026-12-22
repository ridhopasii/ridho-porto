import { pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import ProfileForm from "@/modules/dashboard/components/admin/ProfileForm";
import { getProfileData } from "@/services/profile";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "DashboardPage" });
  return {
    ...pageMetadata(locale, "/admin/profile"),
    title: `Profile Management - ${t("title")}`,
    description: "Manage your digital identity and profile settings.",
  };
}

const ProfileManagementPage = async () => {
  // Fetch the actual profile data from Supabase
  const profileData = await getProfileData();

  return <ProfileForm initialData={profileData} />;
};

export default ProfileManagementPage;
