import Link from "next/link";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi";
import { BiLinkExternal, BiLogoGithub } from "react-icons/bi";
import { getProjectsData } from "@/services/projects";
import { ProjectItem } from "@/common/types/projects";

/* Cover gradien bermerek per proyek — dipakai bila gambar masih placeholder,
   supaya etalase tidak pernah menampilkan gambar kosong/generik. */
const COVER: Record<string, { gradient: string; mark: string; tag: string }> = {
  mitralabs: {
    gradient: "from-forest-800 via-forest-900 to-forest-950",
    mark: "ML",
    tag: "mitralabs.id",
  },
  kampuskita: {
    gradient: "from-forest-600 via-forest-800 to-forest-950",
    mark: "KK",
    tag: "kampuskita.my.id",
  },
  "sujai-travel": {
    gradient: "from-[#0e5a6d] via-[#0a3d4d] to-forest-950",
    mark: "SJ",
    tag: "Danau Toba · Malaysia",
  },
  "video-travel-sumatera": {
    gradient: "from-[#7a4a12] via-[#5c3608] to-forest-950",
    mark: "VT",
    tag: "9:16 · Pasar Malaysia",
  },
  smartmeal: {
    gradient: "from-[#8a5a13] via-forest-800 to-forest-950",
    mark: "SM",
    tag: "Remotion",
  },
};

const coverFor = (project: ProjectItem) =>
  COVER[project.slug] || {
    gradient: "from-forest-700 via-forest-900 to-forest-950",
    mark: project.title.slice(0, 2).toUpperCase(),
    tag: "",
  };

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
          <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
            {locale === "id" ? (
              <>
                Karya <em className="text-brand-gradient not-italic">unggulan</em>
              </>
            ) : (
              <>
                Featured <em className="text-brand-gradient not-italic">work</em>
              </>
            )}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {locale === "id"
              ? "Produk dan konten yang benar-benar dipakai orang."
              : "Products and content people actually use."}
          </p>
        </div>
        <Link
          href="/projects"
          className="group flex shrink-0 items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-500 dark:text-forest-300"
        >
          {locale === "id" ? "Semua proyek" : "All projects"}
          <HiArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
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
              className={`card-lift group relative flex flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white/70 dark:border-white/10 dark:bg-neutral-900/60 ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <Link href={`/projects/${project.slug}`} className="relative block">
                <div
                  className={`relative w-full overflow-hidden bg-gradient-to-br ${cover.gradient} ${
                    wide ? "aspect-[21/9]" : "aspect-[16/9]"
                  }`}
                >
                  {hasRealImage ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div aria-hidden className="bg-dots-light absolute inset-0 opacity-50" />
                      <div
                        aria-hidden
                        className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl transition group-hover:bg-primary-400/45"
                      />
                      <span
                        aria-hidden
                        className="font-display absolute bottom-3 right-5 text-7xl font-bold italic text-white/15 transition duration-500 group-hover:scale-110 group-hover:text-white/25"
                      >
                        {cover.mark}
                      </span>
                      {cover.tag && (
                        <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                          {cover.tag}
                        </span>
                      )}
                    </>
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col space-y-2.5 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`font-bold leading-snug tracking-tight text-neutral-900 dark:text-neutral-50 ${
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
                        className="rounded-full p-1.5 text-neutral-400 transition hover:bg-forest-50 hover:text-forest-700 dark:hover:bg-neutral-800 dark:hover:text-forest-300"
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
                        className="rounded-full p-1.5 text-neutral-400 transition hover:bg-forest-50 hover:text-forest-700 dark:hover:bg-neutral-800 dark:hover:text-forest-300"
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
                        className="rounded-full border border-forest-900/10 bg-forest-50 px-2.5 py-1 text-[11px] font-semibold text-forest-800 dark:border-white/10 dark:bg-neutral-800 dark:text-forest-200"
                      >
                        {stack}
                      </span>
                    ))}
                    {project.stacks.length > (wide ? 6 : 4) && (
                      <span className="px-1 py-1 text-[11px] font-semibold text-neutral-400">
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
