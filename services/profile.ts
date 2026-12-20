import { CURATED_PROFILE } from "@/common/constants/curated";

// Profil publik selalu memakai data terkurasi yang terverifikasi. Baris
// Profile di Supabase pernah berisi foto template dan bio generik, jadi
// nilai DB tidak lagi menimpa identitas publik. cvLink dari DB tetap
// diteruskan bila ada karena itu tautan milik Ridho sendiri.
export const getProfileData = async () => {
  let cvLink: string | null = null;
  try {
    const { createPublicClient } = await import("@/common/utils/serverPublic");
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("Profile")
      .select("cvLink")
      .limit(1)
      .maybeSingle();
    if (data?.cvLink) cvLink = data.cvLink;
  } catch {
    cvLink = null;
  }
  return { ...CURATED_PROFILE, cvLink };
};
