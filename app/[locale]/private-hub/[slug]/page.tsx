import { pageMetadata } from "@/common/constants/metadata";
import { generateMetadata as parentMetadata, default as PrivateHubPage } from "../page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  return { ...await parentMetadata({ params }), ...pageMetadata(locale, `/private-hub/${encodeURIComponent(slug)}`) };
}
export default PrivateHubPage;
