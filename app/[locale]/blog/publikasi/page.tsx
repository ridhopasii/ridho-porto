import { pageMetadata } from "@/common/constants/metadata";
import { generateMetadata as parentMetadata, default as BlogPage } from "../page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...await parentMetadata({ params }), ...pageMetadata(locale, "/blog/publikasi") };
}
export default BlogPage;
