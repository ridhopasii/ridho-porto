import { CURATED_PROJECTS, containsTemplateMarker } from "@/common/constants/curated";
import { createPublicClient } from "@/common/utils/serverPublic";

function logProjectError(operation: string, error: unknown) {
  const detail = error as { message?: string; code?: string } | null;
  console.error("Supabase Project", {
    operation,
    message: detail?.message ?? String(error),
    code: detail?.code,
  });
}

// Tabel Project di Supabase saat ini tidak terbaca oleh anon key
// (mengembalikan [] — kosong atau terblokir RLS), sehingga halaman proyek
// kosong dan slug melempar "Cannot coerce the result to a single JSON
// object". Service ini tidak pernah melempar error ke pengunjung: data DB
// yang valid digabung dengan proyek terkurasi, dan bila DB kosong/error
// proyek terkurasi tetap tampil.
const mapRow = (item: any) => ({
  ...item,
  image: item.imageUrl || item.image || "/images/placeholder.webp",
  is_featured: item.featured ?? item.is_featured ?? false,
  is_show: item.showOnHome ?? item.is_show ?? true,
  link_demo: item.demoUrl || item.link_demo || null,
  link_github: item.repoUrl || item.link_github || null,
  stacks: Array.isArray(item.stacks)
    ? item.stacks
    : item.tags
      ? String(item.tags).split(",").map((t: string) => t.trim()).filter(Boolean)
      : [],
});

export const getProjectsData = async () => {
  let dbProjects: any[] = [];
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase.from("Project").select();
    if (error) logProjectError("getProjectsData", error);
    else if (Array.isArray(data)) {
      dbProjects = data.map(mapRow).filter((p) => !containsTemplateMarker(p));
    }
  } catch (error) {
    logProjectError("getProjectsData", error);
    dbProjects = [];
  }

  const bySlug = new Map<string, any>();
  for (const project of CURATED_PROJECTS) bySlug.set(project.slug, project);
  // Data DB yang valid boleh memperbarui entri terkurasi dengan slug sama,
  // tetapi tidak boleh menghapus karya unggulan dari etalase.
  for (const project of dbProjects) {
    if (project.slug) bySlug.set(project.slug, { ...bySlug.get(project.slug), ...project });
  }
  return Array.from(bySlug.values());
};

export const getProjectsDataBySlug = async (slug: string) => {
  const curated = CURATED_PROJECTS.find((p) => p.slug === slug);
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("Project")
      .select()
      .eq("slug", slug)
      .maybeSingle();
    if (error) logProjectError("getProjectsDataBySlug", error);
    else if (data && !containsTemplateMarker(data)) {
      return { ...(curated || {}), ...mapRow(data) };
    }
  } catch (error) {
    logProjectError("getProjectsDataBySlug", error);
    // jatuh ke data terkurasi di bawah
  }
  return curated || null;
};
