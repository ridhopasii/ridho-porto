import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/common/components/elements/Container";
import ResumeNavigation from "@/modules/resume/components/ResumeNavigation";
import { METADATA } from "@/common/constants/metadata";

type Props = { 
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: `Resume ${METADATA.exTitle}`,
    description: "Resume dan riwayat perjalanan karir, pendidikan, serta organisasi.",
    alternates: { canonical: `${(process.env.DOMAIN || "https://ridhorobbipasi.my.id")}/${locale}` },
  };
}

// Halaman resume dirender dinamis: prerender statis gagal menemukan config
// next-intl di worker build, dan kontennya memang bergantung locale.
export const dynamic = "force-dynamic";

export default async function ResumeLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return (
    <Container data-aos="fade-up">
      <ResumeNavigation />
      
      <div className="animate-[fadeIn_0.5s_ease-out]">
        {children}
      </div>
    </Container>
  );
}
