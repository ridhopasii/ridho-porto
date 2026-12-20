"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { HiOutlineArrowRight } from "react-icons/hi";

import { CURATED_ORGANIZATIONS } from "@/common/constants/curated";

/* Statistik nyata — hanya angka terverifikasi. Jangan tambah karangan. */
const STATS = [
  { value: "300+", id: "Pengguna StudentPlace", en: "StudentPlace users" },
  { value: "500+", id: "Listing marketplace kampus", en: "Campus marketplace listings" },
  { value: "150+", id: "Penjual mahasiswa aktif", en: "Active student sellers" },
  { value: "±3K", id: "Follower Instagram @ridhopasii", en: "Instagram followers @ridhopasii" },
];

export const StatsBand = () => {
  const locale = useLocale();
  const id = locale === "id";
  return (
    <section aria-label={id ? "Statistik" : "Statistics"}>
      <div className="grid grid-cols-2 border-y hairline lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.value + stat.id}
            className={`py-6 ${i % 2 === 0 ? "pr-6" : "border-l hairline pl-6"} ${i >= 2 ? "border-t hairline lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""}`}
          >
            <p className="text-4xl font-medium tabular-nums tracking-tight text-neutral-900 dark:text-neutral-50">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-snug text-neutral-500 dark:text-neutral-400">
              {id ? stat.id : stat.en}
            </p>
          </div>
        ))}
      </div>
      <p className="pt-3 font-mono text-xs text-neutral-500 dark:text-neutral-400">
        {id
          ? "Data StudentPlace per Nov 2026 · Instagram @ridhopasii"
          : "StudentPlace data as of Nov 2026 · Instagram @ridhopasii"}
      </p>
    </section>
  );
};

const PATH = [
  {
    id: { title: "Mahasiswa TI", desc: "D3 Teknik Informatika FV USU angkatan 2025, berangkat dari Dairi dan latar pesantren." },
    en: { title: "Informatics student", desc: "D3 Informatics Engineering at Universitas Sumatera Utara, class of 2025, from Dairi with a pesantren background." },
  },
  {
    id: { title: "Technopreneur", desc: "Pendiri MitraLabs. Membangun KampusKITA, Sujai Travel, dan Video Travel Sumatera." },
    en: { title: "Technopreneur", desc: "Founder of MitraLabs. Building KampusKITA, Sujai Travel, and Video Travel Sumatera." },
  },
  {
    id: { title: "Aktif berorganisasi", desc: "BEM USU, Gekrafs, HIPMI, KAMMI, HIMTI. Jaringan yang diubah jadi kontribusi nyata." },
    en: { title: "Organization active", desc: "BEM USU, Gekrafs, HIPMI, KAMMI, HIMTI. Networks turned into real contributions." },
  },
];

export const IdentityPath = () => {
  const locale = useLocale();
  const id = locale === "id";
  return (
    <section>
      <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
        {id ? "Tiga peran, satu arah" : "Three roles, one direction"}
      </h2>
      <ol className="mt-6 border-t hairline">
        {PATH.map((step, i) => {
          const copy = id ? step.id : step.en;
          return (
            <li key={copy.title} className="grid gap-2 border-b hairline py-5 sm:grid-cols-12 sm:gap-6">
              <span className="font-mono text-xs text-forest-700 dark:text-forest-300 sm:col-span-1 sm:pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-50 sm:col-span-4">
                {copy.title}
              </h3>
              <p className="text-[15px] leading-7 text-neutral-600 dark:text-neutral-400 sm:col-span-7">
                {copy.desc}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export const OrgTimeline = () => {
  const locale = useLocale();
  const id = locale === "id";
  const orgs = [...CURATED_ORGANIZATIONS].sort((a, b) => a.order - b.order).slice(0, 6);
  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
            {id ? "Jejak organisasi" : "Organization track"}
          </h2>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {id
              ? "Keanggotaan yang diubah jadi kontribusi, bukan sekadar jabatan."
              : "Memberships turned into contributions, not just titles."}
          </p>
        </div>
        <Link
          href="/organisasi"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-forest-700 transition-colors hover:text-forest-500 dark:text-forest-300"
        >
          {id ? "Semua" : "View all"}
          <HiOutlineArrowRight size={15} />
        </Link>
      </div>
      <ol className="route-line mt-6">
        {orgs.map((org) => (
          <li
            key={org.slug}
            className="relative flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b hairline py-4 pl-8"
          >
            <span
              aria-hidden
              className="absolute -left-[3px] top-6 h-1.5 w-1.5 rounded-full bg-forest-600 dark:bg-forest-400"
            />
            <span className="font-medium text-neutral-900 dark:text-neutral-50">{org.name}</span>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">{org.role}</span>
            <span className="ml-auto font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
              {org.period}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export const VisionCTA = () => {
  const locale = useLocale();
  const id = locale === "id";
  return (
    <section className="border-y hairline py-10">
      <p className="font-mono text-xs text-forest-700 dark:text-forest-300">
        {id ? "Cita-cita jangka panjang" : "Long-term vision"}
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
        {id
          ? "Membangun Mafaza Group, perusahaan teknologi Islami"
          : "Building Mafaza Group, an Islamic tech company"}
      </h2>
      <p className="mt-4 max-w-xl text-[15px] leading-7 text-neutral-600 dark:text-neutral-400">
        {id
          ? "Portofolio ini fondasinya. Punya proyek website, video travel, atau desain untuk brand-mu? Mari wujudkan lewat MitraLabs."
          : "This portfolio is its foundation. Have a website, travel video, or design project for your brand? Let's build it through MitraLabs."}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-forest-800 px-5 text-sm font-medium text-white transition-colors hover:bg-forest-700 active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          {id ? "Hubungi saya" : "Contact me"}
          <HiOutlineArrowRight size={16} />
        </Link>
        <a
          href="https://mitralabs.id"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-lg border hairline px-5 font-mono text-sm text-neutral-800 transition-colors hover:bg-neutral-100 active:scale-[0.98] dark:text-neutral-100 dark:hover:bg-neutral-800"
        >
          mitralabs.id
        </a>
      </div>
    </section>
  );
};
