"use client";

import DynamicIcon from "@/common/components/DynamicIcon";

interface Skill {
  id: number;
  name: string;
  icon: string;
  background: string;
}

/* Daftar skill statis (dulu marquee berjalan). Nama file dipertahankan
   agar import lama tidak pecah. */
export default function SkillsMarquee({ skills }: { skills: Skill[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill.id}
          className="inline-flex h-9 items-center gap-2 rounded-lg border hairline px-3 text-sm text-neutral-700 dark:text-neutral-300"
        >
          <span aria-hidden className="flex h-4 w-4 items-center justify-center text-neutral-500 dark:text-neutral-400">
            <DynamicIcon name={skill.icon} />
          </span>
          {skill.name}
        </li>
      ))}
    </ul>
  );
}
