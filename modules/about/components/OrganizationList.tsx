import { getTranslations } from "next-intl/server";
import { BsBuildings as OrganizationIcon } from "react-icons/bs";

import SectionHeading from "@/common/components/elements/SectionHeading";
import SectionSubHeading from "@/common/components/elements/SectionSubHeading";
import { PageContentMap, readPageContent } from "@/common/libs/page-content";
import { CURATED_ORGANIZATIONS } from "@/common/constants/curated";

import { OrganizationProps } from "@/common/types/organization";

import OrganizationCard from "./OrganizationCard";

interface OrganizationListProps {
  content?: PageContentMap;
}

const OrganizationList = async ({ content }: OrganizationListProps) => {
  const t = await getTranslations("AboutPage");

  // Organisasi publik memakai data terkurasi (KAMMI Merah Putih Ketua
  // Divisi PSDM, bukan "KAMMI Nusantara Member" dari data lama).
  const filteredOrganizations = CURATED_ORGANIZATIONS as OrganizationProps[];
  const title = readPageContent(
    content,
    "organization.title",
    t("organization.title"),
  );
  const subTitle = readPageContent(
    content,
    "organization.sub_title",
    t("organization.sub_title"),
  );
  const emptyText = readPageContent(content, "no_data", t("no_data"));

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <SectionHeading title={title} icon={<OrganizationIcon />} />
        <SectionSubHeading>
          <p>{subTitle}</p>
        </SectionSubHeading>
      </div>

      {filteredOrganizations.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredOrganizations.map((organization, index) => (
            <OrganizationCard
              key={`${organization.name}-${index}`}
              {...organization}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {emptyText}
        </p>
      )}
    </section>
  );
};

export default OrganizationList;
