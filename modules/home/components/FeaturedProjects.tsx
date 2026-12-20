import Link from "next/link";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi";
import { BiLinkExternal, BiLogoGithub } from "react-icons/bi";
import { getProjectsData } from "@/services/projects";
import { ProjectItem } from "@/common/types/projects";

/* Panel solid per proyek bila gambar masih placeholder. Satu warna,
   inisial serif, tag mono — tanpa gradien dan glow. */
const COVER: Record<string, { mark: string; tag: string }> = {
  mitralabs: { mark: "ML", tag: "mitralabs.id" },
  kampuskita: { mark: "KK", tag: "kampuskita.my.id" },
  "sujai-travel": { mark: "SJ", tag: "Danau Toba · Malaysia" },
  "video-travel-sumatera": { mark: "VT", tag: "9:16 · Pasar Malaysia" },
  smartmeal: { mark: "SM", tag: "Remotion" },
};

const coverFor = (project: ProjectItem) =>
  COVER[project.slug] || { mark: project.title.slice(0, 2).toUpperCase(), tag: "" };

const FeaturedProjects = async () => {
  const locale = await getLocale();
  let all: ProjectItem[] = [];
  try {
    all = (await getProjectsData()) as ProjectItem[];
  } catch {
    return null;
  }

  const featuredProjects: ProjectItem[] = all
    .filter((p) => p.is_show && p.is_featured)
    .sort((a, b) => (a.id ?? 0) - (b.id ?? 0))
    .slice(0, 5);

  if (featuredProjects.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
            {locale === "id" ? "Karya unggulan" : "Featured work"}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {locale === "id"
              ? "Produk dan konten yang benar-benar dipakai orang."
              : "Products and content people actually use."}
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-forest-700 transition-colors hover:text-forest-500 dark:text-forest-300"
        >
          {locale === "id" ? "Semua proyek" : "All projects"}
          <HiArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {featuredProjects.map((project, index) => {
          const cover = coverFor(project);
          const hasRealImage =
            project.image && !project.image.includes("placeholder");
          const wide = index === 0;
          return (
            <article
              key={project.id}
              className={`card-lift group relative flex flex-col overflow-hidden rounded-2xl border hairline bg-[#fdfbf7] dark:bg-neutral-900 ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <Link href={`/projects/${project.slug}`} className="relative block">
                <div
                  className={`relative w-full overflow-hidden bg-forest-900 ${
                    wide ? "aspect-[21/9]" : "aspect-[16/9]"
                  }`}
                >
                  {hasRealImage ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <span aria-hidden className="font-display absolute bottom-4 right-6 text-6xl font-medium text-white/20">
                        {cover.mark}
                      </span>
                      {cover.tag && (
                        <span className="absolute left-5 top-5 font-mono text-xs text-forest-100/80">
                          {cover.tag}
                        </span>
                      )}
                    </>
                  )}
                </div>
              </Link>

              <div className="flex flex-1 flex-col space-y-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`font-medium leading-snug tracking-tight text-neutral-900 dark:text-neutral-50 ${
                      wide ? "text-xl sm:text-2xl" : "text-base"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-forest-700 dark:hover:text-forest-300"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <div className="flex shrink-0 items-center gap-1">
                    {project.link_github && (
                      <a
                        href={project.link_github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub: ${project.title}`}
                        className="rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-forest-700 dark:hover:bg-neutral-800 dark:hover:text-forest-300"
                      >
                        <BiLogoGithub size={17} />
                      </a>
                    )}
                    {project.link_demo && (
                      <a
                        href={project.link_demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Demo: ${project.title}`}
                        className="rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-forest-700 dark:hover:bg-neutral-800 dark:hover:text-forest-300"
                      >
                        <BiLinkExternal size={17} />
                      </a>
                    )}
                  </div>
                </div>
                {project.description && (
                  <p
                    className={`flex-1 leading-relaxed text-neutral-600 dark:text-neutral-400 ${
                      wide ? "text-[15px]" : "line-clamp-3 text-sm"
                    }`}
                  >
                    {project.description}
                  </p>
                )}
                {project.stacks && project.stacks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stacks.slice(0, wide ? 6 : 4).map((stack: string) => (
                      <span
                        key={stack}
                        className="rounded-md border hairline px-2 py-1 font-mono text-[11px] text-neutral-600 dark:text-neutral-300"
                      >
                        {stack}
                      </span>
                    ))}
                    {project.stacks.length > (wide ? 6 : 4) && (
                      <span className="px-1 py-1 font-mono text-[11px] text-neutral-400">
                        +{project.stacks.length - (wide ? 6 : 4)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedProjects;
