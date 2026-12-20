"use client";

import DynamicIcon from "@/common/components/DynamicIcon";

interface Skill {
  id: number;
  name: string;
  icon: string;
  background: string;
}

interface SkillsMarqueeProps {
  skills: Skill[];
}

export default function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  // Split skills into 3 groups
  const row1: Skill[] = [];
  const row2: Skill[] = [];
  const row3: Skill[] = [];

  skills.forEach((skill, idx) => {
    if (idx % 3 === 0) {
      row1.push(skill);
    } else if (idx % 3 === 1) {
      row2.push(skill);
    } else {
      row3.push(skill);
    }
  });

  const renderSkillCard = (skill: Skill, idx: number) => (
    <div
      key={`${skill.id}-${idx}`}
      title={skill.name}
      className="flex items-center gap-2 px-4 py-2.5 mx-1.5 rounded-full border border-forest-900/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 backdrop-blur-sm hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-neutral-800 transition-all duration-200 cursor-default shadow-sm select-none"
    >
      <span className="w-4 h-4 flex items-center justify-center text-neutral-600 dark:text-neutral-400">
        <DynamicIcon name={skill.icon} />
      </span>
      <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );

  const rows = [row1, row2, row3];
  return (
    <div className="group relative w-full space-y-3 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
          style={{ animationDirection: r % 2 ? "reverse" : "normal", animationDuration: `${30 + r * 6}s` }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
              {[...row, ...row, ...row].map((skill, idx) => renderSkillCard(skill, idx + dup * 100))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
