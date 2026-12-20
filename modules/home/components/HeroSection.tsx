"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { HiOutlineArrowRight, HiOutlineExternalLink } from "react-icons/hi";
import useSWR from "swr";

import { fetcher } from "@/services/fetcher";
import { PageContentMap, readPageContent } from "@/common/libs/page-content";
import { CURATED_PROFILE } from "@/common/constants/curated";

interface HeroSectionProps {
  content?: PageContentMap;
}

const SOCIALS = [
  { label: "Instagram", handle: "@ridhopasii", href: "https://www.instagram.com/ridhopasii/" },
  { label: "TikTok", handle: "@ridhopasii", href: "https://www.tiktok.com/@ridhopasii" },
  { label: "LinkedIn", handle: "in/ridhopasii", href: "https://id.linkedin.com/in/ridhopasii" },
  { label: "GitHub", handle: "ridhopasii", href: "https://github.com/ridhopasii" },
];

/* Hero unslop: catatan lapangan. Meta mono, headline serif solid,
   peran sebagai daftar bernomor, foto polos dengan keterangan. */
const HeroSection = ({ content }: HeroSectionProps) => {
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const { data: profile } = useSWR("/api/profile", fetcher);

  const avatarUrl = profile?.avatarUrl || CURATED_PROFILE.avatarUrl;
  const fullName = profile?.fullName || CURATED_PROFILE.fullName;
  const id = locale === "id";

  const roles = id
    ? ["Pendiri MitraLabs", "Mahasiswa D3 Teknik Informatika FV USU", "Pembangun KampusKITA", "Kreator Video Travel Sumatera"]
    : ["Founder of MitraLabs", "D3 Informatics student at USU", "Builder of KampusKITA", "Travel video creator"];

  return (
    <section className="animate-fade-up">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b hairline pb-4 font-mono text-xs text-neutral-500 dark:text-neutral-400">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-forest-500" />
          {id ? "Terbuka untuk proyek freelance" : "Open to freelance projects"}
        </span>
        <span>Dairi → Medan, Sumatera Utara</span>
        <span className="ml-auto hidden sm:inline">mitralabs.id</span>
      </div>

      <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-5xl font-medium leading-[1.04] tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-6xl">
            Ridho Robbi Pasi
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            {id
              ? "Membangun produk digital dan video komersial dari Medan, untuk kampus dan pasar Malaysia."
              : "Building digital products and commercial video from Medan, for campuses and the Malaysian market."}
          </p>

          <ol className="mt-8 border-t hairline">
            {roles.map((role, i) => (
              <li
                key={role}
                className="flex items-baseline gap-4 border-b hairline py-3 text-[15px] text-neutral-800 dark:text-neutral-200"
              >
                <span className="font-mono text-xs text-forest-700 dark:text-forest-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {role}
              </li>
            ))}
          </ol>

          <div className="mt-8 max-w-xl space-y-3 text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
            <p>{readPageContent(content, "resume.paragraph_1", t("resume.paragraph_1"))}</p>
            <p>{readPageContent(content, "resume.paragraph_2", t("resume.paragraph_2"))}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-forest-800 px-5 text-sm font-medium text-white transition-colors hover:bg-forest-700 active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            >
              {id ? "Lihat karya" : "View work"}
              <HiOutlineArrowRight size={16} />
            </Link>
            <a
              href="https://mitralabs.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border hairline px-5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 active:scale-[0.98] dark:text-neutral-100 dark:hover:bg-neutral-800"
            >
              MitraLabs
              <HiOutlineExternalLink size={15} />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 transition-colors hover:text-forest-700 dark:text-neutral-400 dark:hover:text-forest-300"
                >
                  {s.label}{" "}
                  <span className="font-mono text-xs">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border hairline">
            <Image
              src={avatarUrl}
              alt={fullName}
              width={720}
              height={860}
              priority
              className="aspect-[5/6] w-full object-cover object-top"
            />
          </div>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pt-3 text-sm">
            <span className="font-medium text-neutral-900 dark:text-neutral-50">{fullName}</span>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
              {id ? "Pendiri MitraLabs · D3 TI FV USU '25" : "Founder of MitraLabs · Informatics, USU '25"}
            </span>
          </figcaption>
          <div className="mt-4 grid grid-cols-2 border-t hairline">
            <div className="border-r hairline py-3 pr-4">
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">KampusKITA</p>
              <p className="mt-1 text-base font-medium tabular-nums text-neutral-900 dark:text-neutral-50">
                300+ {id ? "pengguna" : "users"}
              </p>
            </div>
            <div className="py-3 pl-4">
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {id ? "Rute" : "Route"}
              </p>
              <p className="mt-1 text-base font-medium text-neutral-900 dark:text-neutral-50">
                Dairi → Medan
              </p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
};

export default HeroSection;
