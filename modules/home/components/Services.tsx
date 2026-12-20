"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

import useSWR from "swr";

import SectionHeading from "@/common/components/elements/SectionHeading";
import SectionSubHeading from "@/common/components/elements/SectionSubHeading";
import DynamicIcon from "@/common/components/DynamicIcon";
import { fetcher } from "@/services/fetcher";
import { CURATED_SERVICES } from "@/common/constants/curated";

const Services = () => {
  const t = useTranslations("HomePage.services");
  const router = useRouter();

  const { data: dbServices } = useSWR("/api/admin/services", fetcher);
  // Layanan terkurasi selalu tampil; data DB hanya dipakai bila judulnya
  // sudah mencakup layanan video travel (etalase utama Ridho).
  const services =
    Array.isArray(dbServices) &&
    dbServices.some((item: any) => /video|travel/i.test(item?.title || ""))
      ? dbServices
      : CURATED_SERVICES;


  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <SectionHeading title={t("title")} />
        <SectionSubHeading>{t("sub_title")}</SectionSubHeading>
      </div>

      {services && services.length > 0 && (
        <div className="grid grid-cols-1 border-t hairline sm:grid-cols-2">
          {services.map((item: any) => (
            <article
              key={item.id}
              className="border-b hairline py-6 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
            >

              <div className="space-y-4">
                <div className="flex h-6 w-6 items-center justify-center text-forest-700 dark:text-forest-300">
                  {item.icon?.startsWith("http") || item.icon?.startsWith("/") ? (
                    <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
                  ) : (
                    <DynamicIcon name={item.icon || "HiOutlineBriefcase"} size={20} />
                  )}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-50">
                    {item.title}
                  </h4>
                  <p className="text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="border-b hairline pb-8">
        <p className="text-lg font-medium text-neutral-900 dark:text-neutral-50">{t("cta.title")}</p>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
          {t("cta.sub_title")}
        </p>
        <button
          type="button"
          onClick={() => router.push("/#contact")}
          className="mt-5 inline-flex h-11 items-center rounded-lg bg-forest-800 px-5 text-sm font-medium text-white transition-colors hover:bg-forest-700 active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          {t("cta.button")}
        </button>
      </div>
    </section>
  );
};

export default Services;
