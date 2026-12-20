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
        <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
          {t("skills.title")}
        </h2>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          {t("skills.sub_title")}
        </p>
      </div>

      <SkillsMarquee skills={uniqueSkills} />
    </section>
  );
};

export default HomeSkills;
