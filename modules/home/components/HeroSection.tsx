"use client";

import { useMemo } from "react";
import { m as motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { MdLocationOn as LocationIcon } from "react-icons/md";
import {
  BsGithub as GithubIcon,
  BsInstagram as InstagramIcon,
  BsLinkedin as LinkedinIcon,
  BsTiktok as TiktokIcon,
} from "react-icons/bs";
import { HiOutlineArrowRight, HiOutlineExternalLink } from "react-icons/hi";
import useSWR from "swr";

import { fetcher } from "@/services/fetcher";
import { PageContentMap, readPageContent } from "@/common/libs/page-content";
import { CURATED_PROFILE } from "@/common/constants/curated";
import RotatingText from "@/common/components/elements/RotatingText";

interface HeroSectionProps {
  content?: PageContentMap;
}

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/ridhopasii/", icon: <InstagramIcon size={17} /> },
  { label: "TikTok", href: "https://www.tiktok.com/@ridhopasii", icon: <TiktokIcon size={16} /> },
  { label: "LinkedIn", href: "https://id.linkedin.com/in/ridhopasii", icon: <LinkedinIcon size={17} /> },
  { label: "GitHub", href: "https://github.com/ridhopasii", icon: <GithubIcon size={17} /> },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const HeroSection = ({ content }: HeroSectionProps) => {
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const { data: profile } = useSWR("/api/profile", fetcher);
  const { data: galleryData } = useSWR("/api/admin/gallery", fetcher);

  const avatarUrl = profile?.avatarUrl || CURATED_PROFILE.avatarUrl;
  const fullName = profile?.fullName || CURATED_PROFILE.fullName;
  const location = profile?.location || CURATED_PROFILE.location;

  const rotatingTexts = useMemo(
    () =>
      readPageContent(
        content,
        "hero.rotating_texts",
        locale === "id"
          ? "Pendiri MitraLabs,Mahasiswa Teknik Informatika USU,Pembangun KampusKITA,Kreator Video Travel"
          : "Founder of MitraLabs,Informatics Student at USU,Builder of KampusKITA,Travel Video Creator",
      )
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    [content, locale],
  );

  const galleryItems = useMemo(
    () =>
      Array.isArray(galleryData)
        ? galleryData
            .filter(
              (item: any) =>
                !/test|example\.com/i.test(
                  `${item?.title || ""} ${item?.description || ""} ${JSON.stringify(item?.images || "")}`,
                ),
            )
            .map((item: any) => item.images?.[0] || item.imageUrl)
            .filter(
              (src: any) =>
                typeof src === "string" && (src.startsWith("http") || src.startsWith("/")),
            )
            .slice(0, 4)
        : [],
    [galleryData],
  );

  return (
    <section className="relative">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* ------- Kolom teks ------- */}
        <div className="space-y-6 lg:col-span-7">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-forest-900/15 bg-forest-50 px-3.5 py-1.5 text-[12px] font-semibold text-forest-800 dark:border-white/15 dark:bg-forest-900/60 dark:text-forest-100 sm:text-[13px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest-500" />
              </span>
              {locale === "id"
                ? "Terbuka untuk proyek freelance"
                : "Open to freelance projects"}
              <span aria-hidden className="text-primary-500">•</span>
              <span className="hidden items-center gap-1 font-medium text-neutral-500 dark:text-neutral-400 min-[420px]:inline-flex">
                <LocationIcon size={13} /> Medan, Sumut
              </span>
            </span>
          </motion.div>

          <motion.div {...fadeUp(0.08)} className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {locale === "id" ? "Halo, saya" : "Hi, I'm"}
            </p>
            <h1 className="font-display text-[2.9rem] font-semibold leading-[1.02] tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-6xl lg:text-[4.2rem]">
              Ridho Robbi{" "}
              <em className="text-brand-gradient">Pasi</em>
            </h1>
            <div aria-hidden className="arc-gold w-40" />
            <div className="flex min-h-[2.2em] flex-wrap items-baseline gap-x-2 pt-1 text-lg font-medium leading-snug text-neutral-600 dark:text-neutral-300 sm:min-h-0 sm:text-2xl">
              <RotatingText
                texts={rotatingTexts}
                mainClassName="inline-flex"
                splitBy="characters"
                staggerDuration={0.018}
                staggerFrom="first"
                rotationInterval={3000}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                elementLevelClassName="font-bold text-forest-700 dark:text-forest-300"
              />
            </div>
          </motion.div>

          <motion.div
            {...fadeUp(0.16)}
            className="max-w-xl space-y-3 text-[15px] leading-7 text-neutral-600 dark:text-neutral-400 sm:text-base"
          >
            <p>{readPageContent(content, "resume.paragraph_1", t("resume.paragraph_1"))}</p>
            <p>{readPageContent(content, "resume.paragraph_2", t("resume.paragraph_2"))}</p>
          </motion.div>

          <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-forest-900/25 transition hover:bg-forest-700 active:scale-95 dark:bg-forest-600 dark:hover:bg-forest-500"
            >
              {locale === "id" ? "Lihat Karya" : "View My Work"}
              <HiOutlineArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="https://mitralabs.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-6 py-3 text-sm font-bold text-neutral-800 transition hover:border-primary-400 hover:text-primary-700 active:scale-95 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-100 dark:hover:border-primary-400"
            >
              MitraLabs
              <HiOutlineExternalLink size={14} />
            </a>
            <div className="flex items-center gap-1.5 pl-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/70 text-neutral-600 transition hover:-translate-y-0.5 hover:border-forest-400 hover:text-forest-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:text-forest-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ------- Kolom foto ------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[380px]"
        >
          <div
            aria-hidden
            className="absolute -inset-3 rotate-2 rounded-[2.2rem] bg-gradient-to-br from-forest-500/30 via-transparent to-primary-400/40 blur-[2px]"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_40px_80px_-35px_rgb(7_35_26/0.55)] dark:border-white/10">
            <Image
              src={avatarUrl}
              alt={fullName}
              width={720}
              height={860}
              priority
              className="aspect-[5/6] w-full object-cover object-top"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 space-y-0.5 p-5 text-white">
              <p className="font-display text-xl font-semibold leading-tight">{fullName}</p>
              <p className="text-[13px] text-forest-100/90">
                {locale === "id"
                  ? "Pendiri MitraLabs · D3 TI FV USU '25"
                  : "Founder of MitraLabs · Informatics, USU '25"}
              </p>
            </div>
          </div>

          {/* Chip melayang */}
          <div className="animate-float absolute -left-4 top-8 rounded-2xl border border-neutral-200/80 bg-white/90 px-3.5 py-2 shadow-lg backdrop-blur dark:border-white/10 dark:bg-neutral-900/90 sm:-left-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
              KampusKITA
            </p>
            <p className="text-sm font-extrabold text-forest-800 dark:text-forest-200">
              300+ {locale === "id" ? "pengguna" : "users"}
            </p>
          </div>
          <div
            className="animate-float absolute -right-3 bottom-24 rounded-2xl border border-neutral-200/80 bg-white/90 px-3.5 py-2 shadow-lg backdrop-blur dark:border-white/10 dark:bg-neutral-900/90 sm:-right-6"
            style={{ animationDelay: "1.6s" }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
              {locale === "id" ? "Asal" : "From"}
            </p>
            <p className="text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
              Dairi → Medan
            </p>
          </div>
        </motion.div>
      </div>

      {/* Strip galeri bila ada foto valid dari Supabase */}
      {galleryItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-10 grid grid-cols-4 gap-3"
        >
          {galleryItems.map((src: string, i: number) => (
            <Link
              key={src + i}
              href="/social-media"
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800"
            >
              <Image
                src={src}
                alt={locale === "id" ? "Galeri Ridho" : "Ridho's gallery"}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-forest-950/0 transition group-hover:bg-forest-950/25" />
            </Link>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default HeroSection;
