import { BiCodeAlt as SkillsIcon } from "react-icons/bi";
import { getTranslations } from "next-intl/server";

import { CURATED_SKILLS } from "@/common/constants/curated";
import SkillsMarquee from "./SkillsMarquee";

interface Skill {
  id: number;
  name: string;
  icon: string;
  background: string;
}

const HomeSkills = async () => {
  const t = await getTranslations("HomePage");

  // Tabel Skill berisi duplikat dan entri bukan-skill (mis. "MacBook Pro"),
  // jadi etalase memakai daftar bersih terkurasi.
  const stacksInArray: Skill[] = CURATED_SKILLS;

  // Filter out duplicates (case-insensitive name check)
  const seen = new Set<string>();
  const uniqueSkills = stacksInArray.filter((skill) => {
    const nameKey = skill.name.toLowerCase().trim();
    if (seen.has(nameKey)) return false;
    seen.add(nameKey);
    return true;
  });

  if (uniqueSkills.length === 0) return null;

  return (
    <section className="space-y-4">
      <div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest-900 text-primary-300 dark:bg-forest-800"><SkillsIcon size={20} /></span>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
            {t("skills.title")}
          </h2>
        </div>
        <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-0.5">
          {t("skills.sub_title")}
        </p>
      </div>

      <SkillsMarquee skills={uniqueSkills} />
    </section>
  );
};

export default HomeSkills;
