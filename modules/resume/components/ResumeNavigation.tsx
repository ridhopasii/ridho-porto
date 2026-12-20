"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLocale } from "next-intl";

const ITEMS = [
  { path: "profil", label: "Profil", href: "" },
  { path: "karir", label: "Karir", href: "/karir" },
  { path: "pendidikan", label: "Pendidikan", href: "/pendidikan" },
  { path: "organisasi", label: "Organisasi", href: "/organisasi" },
  { path: "pencapaian", label: "Pencapaian", href: "/pencapaian" },
];

/* Navigasi resume sebagai tautan teks bergaris, tanpa pill. */
const ResumeNavigation = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const isActive = (path: string) =>
    path === "profil"
      ? pathname === `/${locale}` || pathname === `/${locale}/`
      : pathname.includes(`/${path}`);

  return (
    <nav aria-label="Resume" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b hairline">
      {ITEMS.map((item) => (
        <Link
          key={item.path}
          href={`/${locale}${item.href}`}
          scroll={false}
          aria-current={isActive(item.path) ? "page" : undefined}
          className={`-mb-px border-b-2 pb-3 text-sm transition-colors ${
            isActive(item.path)
              ? "border-forest-700 font-medium text-neutral-900 dark:border-forest-400 dark:text-neutral-50"
              : "border-transparent text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default ResumeNavigation;
