import Link from "next/link";
import { HiOutlineArrowSmRight as ViewIcon } from "react-icons/hi";
import { useTranslations } from "next-intl";
import { TbPinnedFilled as PinIcon } from "react-icons/tb";

import Image from "@/common/components/elements/Image";
import { ProjectItem } from "@/common/types/projects";
import { STACKS } from "@/common/constants/stacks";

const ProjectCard = ({
  title,
  slug,
  description,
  image,
  stacks,
  is_featured,
}: ProjectItem) => {
  const t = useTranslations("ProjectsPage");

  const trimmedContent =
    description.slice(0, 85) + (description.length > 85 ? "..." : "");

  return (
    <Link href={`/projects/${slug}`}>
      <article className="card-lift group relative cursor-pointer overflow-hidden rounded-2xl border hairline bg-[#fdfbf7] dark:bg-neutral-900">
        {is_featured && (
          <div className="absolute right-3 top-3 z-10 flex items-center gap-x-1 rounded-md bg-neutral-900/85 px-2 py-1 font-mono text-xs text-white">
            <PinIcon size={15} />
            <span>Featured</span>
          </div>
        )}
        <div className="relative">
          {image && !image.includes("placeholder") ? (
            <Image
              src={image}
              alt={title}
              width={450}
              height={200}
              className="h-[200px] w-full object-cover"
            />
          ) : (
            <div className="relative h-[200px] w-full overflow-hidden bg-forest-900">
              <span aria-hidden className="font-display absolute bottom-3 right-5 text-6xl font-medium text-white/20">
                {title.slice(0, 2).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        <div className="space-y-2 p-6">
          <h3 className="font-medium tracking-tight text-neutral-900 transition-colors group-hover:text-forest-700 dark:text-neutral-50 dark:group-hover:text-forest-300">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {trimmedContent}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {stacks.map((stack: string, index: number) => {
              const stackData = STACKS[stack];
              if (!stackData) return null;

              return (
                <div key={index} className={`${stackData.color}`}>
                  {stackData.icon}
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
