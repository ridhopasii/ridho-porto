"use client";

import { useRouter } from "next/navigation";
import { m as motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { GiExtraTime as CTAIcon } from "react-icons/gi";
import { GiTimeTrap as ServiceIcon } from "react-icons/gi";
import useSWR from "swr";

import Card from "@/common/components/elements/Card";
import Button from "@/common/components/elements/Button";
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

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <SectionHeading title={t("title")} icon={<ServiceIcon size={24} />} />
        <SectionSubHeading>{t("sub_title")}</SectionSubHeading>
      </div>

      {services && services.length > 0 && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {services.map((item: any) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden card-lift rounded-3xl border border-forest-900/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 p-6 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Glassmorphic Top Gradient Highlight */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest-50/70 via-transparent to-transparent dark:from-forest-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-forest-900 text-primary-300 dark:bg-forest-800 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-forest-700 transition-all duration-300">
                  {item.icon?.startsWith("http") || item.icon?.startsWith("/") ? (
                    <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
                  ) : (
                    <DynamicIcon name={item.icon || "HiOutlineBriefcase"} size={24} />
                  )}
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-lg text-neutral-800 dark:text-neutral-100 group-hover:text-forest-700 dark:group-hover:text-forest-300 transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* CTA Section */}
      <Card className="space-y-4 p-6 relative overflow-hidden group">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-500/10 via-transparent to-transparent dark:from-forest-500/15 opacity-100" />
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              duration: 1,
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            <CTAIcon size={27} className="text-forest-700 dark:text-forest-300" />
          </motion.div>
          <p className="text-lg font-medium text-neutral-900 dark:text-neutral-50">
            {t("cta.title")}
          </p>
        </div>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          {t("cta.sub_title")}
        </p>
        <Button
          className="transition duration-300 hover:scale-105 active:scale-95 bg-forest-800 hover:bg-forest-700 text-white border-none shadow-lg shadow-forest-900/25 rounded-full px-6"
          onClick={() => router.push("/#contact")}
        >
          {t("cta.button")}
        </Button>
      </Card>
    </section>
  );
};

export default Services;
