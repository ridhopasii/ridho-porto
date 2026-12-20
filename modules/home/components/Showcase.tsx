"use client";

import Link from "next/link";
import { m as motion } from "framer-motion";
import { useLocale } from "next-intl";
import {
  HiOutlineArrowRight,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
} from "react-icons/hi";

import { CURATED_ORGANIZATIONS } from "@/common/constants/curated";

/* ------------------------------------------------------------------ */
/* Statistik nyata — hanya angka terverifikasi (impor memori Ridho     */
/* 2026-12-20 & laporan jejak online). Jangan tambah angka karangan.  */
/* ------------------------------------------------------------------ */
const STATS = [
  { value: "300+", id: "Pengguna StudentPlace", en: "StudentPlace users" },
  { value: "500+", id: "Listing marketplace kampus", en: "Campus marketplace listings" },
  { value: "150+", id: "Penjual mahasiswa aktif", en: "Active student sellers" },
  { value: "±3K", id: "Follower Instagram @ridhopasii", en: "Instagram followers @ridhopasii" },
];

export const StatsBand = () => {
  const locale = useLocale();
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl bg-forest-900 px-6 py-8 text-forest-50 shadow-[0_30px_60px_-30px_rgb(7_35_26/0.7)] dark:bg-forest-950 dark:ring-1 dark:ring-white/10"
    >
      <div aria-hidden className="bg-dots-light absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-400/25 blur-3xl"
      />
      <div className="relative grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.value + stat.id} className="space-y-1">
            <p className="font-display text-4xl font-semibold tracking-tight text-primary-300 sm:text-5xl">
              {stat.value}
            </p>
            <p className="text-[13px] leading-snug text-forest-100/80">
              {locale === "id" ? stat.id : stat.en}
            </p>
          </div>
        ))}
      </div>
      <p className="relative mt-6 text-[11px] uppercase tracking-[0.18em] text-forest-200/60">
        {locale === "id"
          ? "Data StudentPlace per Nov 2026 · Instagram @ridhopasii"
          : "StudentPlace data as of Nov 2026 · Instagram @ridhopasii"}
      </p>
    </motion.section>
  );
};

/* ------------------------------------------------------------------ */
/* Jalur identitas: Mahasiswa TI -> Technopreneur -> Organisasi        */
/* ------------------------------------------------------------------ */
const PATH = [
  {
    icon: <HiOutlineAcademicCap size={22} />,
    id: {
      title: "Mahasiswa TI",
      desc: "D3 Teknik Informatika FV USU angkatan 2025, berangkat dari Dairi dan latar pesantren.",
    },
    en: {
      title: "Informatics Student",
      desc: "D3 Informatics Engineering at Universitas Sumatera Utara, class of 2025, from Dairi with a pesantren background.",
    },
  },
  {
    icon: <HiOutlineBriefcase size={22} />,
    id: {
      title: "Technopreneur",
      desc: "Pendiri MitraLabs — membangun KampusKITA, Sujai Travel, dan Video Travel Sumatera.",
    },
    en: {
      title: "Technopreneur",
      desc: "Founder of MitraLabs — building KampusKITA, Sujai Travel, and Video Travel Sumatera.",
    },
  },
  {
    icon: <HiOutlineUserGroup size={22} />,
    id: {
      title: "Aktif Berorganisasi",
      desc: "BEM USU, Gekrafs, HIPMI, KAMMI, HIMTI — jaringan yang diubah jadi kontribusi nyata.",
    },
    en: {
      title: "Organization Active",
      desc: "BEM USU, Gekrafs, HIPMI, KAMMI, HIMTI — networks turned into real contributions.",
    },
  },
];

export const IdentityPath = () => {
  const locale = useLocale();
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
          {locale === "id" ? (
            <>
              Tiga peran, <em className="text-brand-gradient not-italic">satu arah</em>
            </>
          ) : (
            <>
              Three roles, <em className="text-brand-gradient not-italic">one direction</em>
            </>
          )}
        </h2>
        <div aria-hidden className="arc-gold mb-2 hidden w-32 sm:block" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {PATH.map((step, i) => {
          const copy = locale === "id" ? step.id : step.en;
          return (
            <motion.article
              key={copy.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="card-lift group relative overflow-hidden rounded-3xl border border-forest-900/10 bg-white/70 p-6 dark:border-white/10 dark:bg-neutral-900/60"
            >
              <span
                aria-hidden
                className="font-display absolute -right-1 -top-4 text-7xl font-bold text-forest-900/5 dark:text-white/5"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-primary-300 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-forest-800">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                  {copy.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {copy.desc}
                </p>
              </div>
              {i < PATH.length - 1 && (
                <HiOutlineArrowRight
                  aria-hidden
                  className="absolute right-4 top-6 hidden text-primary-500 md:block"
                  size={18}
                />
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Timeline organisasi (data terkurasi, klaim rendah)                  */
/* ------------------------------------------------------------------ */
export const OrgTimeline = () => {
  const locale = useLocale();
  const orgs = [...CURATED_ORGANIZATIONS].sort((a, b) => a.order - b.order).slice(0, 6);
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
            {locale === "id" ? "Jejak organisasi" : "Organization track"}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {locale === "id"
              ? "Keanggotaan yang diubah jadi kontribusi, bukan sekadar jabatan."
              : "Memberships turned into contributions, not just titles."}
          </p>
        </div>
        <Link
          href="/organisasi"
          className="group flex shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-500 dark:text-forest-300"
        >
          {locale === "id" ? "Semua" : "View all"}
          <HiOutlineArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ol className="relative space-y-0 border-l-2 border-dashed border-forest-900/15 pl-0 dark:border-white/15">
        {orgs.map((org, i) => (
          <motion.li
            key={org.slug}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group relative flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 pl-8"
          >
            <span
              aria-hidden
              className="absolute -left-[7px] top-5 h-3 w-3 rounded-full border-2 border-primary-400 bg-light transition-transform group-hover:scale-125 dark:bg-dark"
            />
            <span className="font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              {org.name}
            </span>
            <span className="rounded-full bg-forest-100 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800 dark:bg-forest-900 dark:text-forest-200">
              {org.role}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              {org.period}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* CTA visi: Mafaza Group                                              */
/* ------------------------------------------------------------------ */
export const VisionCTA = () => {
  const locale = useLocale();
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 px-6 py-10 text-center text-forest-50 sm:px-10"
    >
      <div aria-hidden className="bg-grid-brand absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-primary-400/30 blur-3xl"
      />
      <div className="relative mx-auto max-w-xl space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary-300">
          {locale === "id" ? "Cita-cita jangka panjang" : "Long-term vision"}
        </p>
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {locale === "id" ? (
            <>
              Membangun <em className="text-primary-300">Mafaza Group</em>,
              perusahaan teknologi Islami
            </>
          ) : (
            <>
              Building <em className="text-primary-300">Mafaza Group</em>,
              an Islamic tech company
            </>
          )}
        </h2>
        <p className="text-sm leading-relaxed text-forest-100/85 sm:text-base">
          {locale === "id"
            ? "Portofolio ini fondasinya. Punya proyek website, video travel, atau desain untuk brand-mu? Mari wujudkan lewat MitraLabs."
            : "This portfolio is its foundation. Have a website, travel video, or design project for your brand? Let's build it through MitraLabs."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary-400 px-6 py-3 text-sm font-bold text-forest-950 shadow-lg shadow-primary-500/25 transition hover:bg-primary-300 active:scale-95"
          >
            {locale === "id" ? "Hubungi Saya" : "Contact Me"}
            <HiOutlineArrowRight size={15} />
          </Link>
          <a
            href="https://mitralabs.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-95"
          >
            mitralabs.id
          </a>
        </div>
      </div>
    </motion.section>
  );
};
