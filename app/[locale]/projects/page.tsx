import { pageMetadata } from "@/common/constants/metadata";
export const revalidate = 60;
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import Container from "@/common/components/elements/Container";
import PageHeading from "@/common/components/elements/PageHeading";
import Projects from "@/modules/projects";
import { getProjectsData } from "@/services/projects";

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });

  return {
    ...pageMetadata(locale, "/projects"),
    title: t("title"),
    description: t("description"),
    keywords: "portfolio frontend developer, software engineer jambi",
  };
}

const ProjectsPage = async ({ params }: ProjectsPageProps) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  const projects = await getProjectsData();

  return (
    <Container data-aos="fade-up">
      <PageHeading title={t("title")} description={t("description")} />
      <Projects projects={projects} />
    </Container>
  );
};

export default ProjectsPage;
