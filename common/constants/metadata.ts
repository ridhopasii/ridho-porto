export const SITE_URL = "https://www.ridhorobbipasi.my.id";

export const METADATA = {
  creator: "Ridho Robbi Pasi",
  description: "Portofolio Ridho Robbi Pasi, pendiri MitraLabs — mahasiswa Teknik Informatika USU yang membangun KampusKITA, Sujai Travel, dan Video Travel Sumatera.",
  keyword: "Ridho Robbi Pasi, MitraLabs, Teknik Informatika USU, KampusKITA, Sujai Travel, Video Travel Sumatera, Mafaza Group, Next.js, React, Web Developer, Medan, Dairi",
  authors: {
    name: "Ridho Robbi Pasi",
    url: SITE_URL,
  },
  openGraph: {
    url: SITE_URL,
    siteName: "Ridho Robbi Pasi",
    image: "/og",
  },
  profile: `${SITE_URL}/profile.webp`,
};

export function pageMetadata(locale: string, path = "") {
  const url = SITE_URL + "/" + locale + path;
  return {
    alternates: { canonical: url },
    openGraph: {
      url,
      locale: locale === "id" ? "id_ID" : "en_US",
      siteName: METADATA.openGraph.siteName,
      images: METADATA.openGraph.image,
      type: "website" as const,
    },
  };
}
