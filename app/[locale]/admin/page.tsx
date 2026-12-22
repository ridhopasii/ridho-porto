import { pageMetadata } from "@/common/constants/metadata";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import AdminOverview from "@/modules/dashboard/components/admin/AdminOverview";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "DashboardPage" });
  return {
    ...pageMetadata(locale, "/admin"),
    title: `Admin Overview - ${t("title")}`,
    description: t("description"),
  };
}

const PrivateDashboardPage = async () => {
  return <AdminOverview />;
};

export default PrivateDashboardPage;
