import { Suspense } from "react";

import { PageContentMap } from "@/common/libs/page-content";

import HeroSection from "./HeroSection";
import HomeSkills from "./HomeSkills";
import Services from "./Services";
import Testimonials from "./Testimonials";
import ContactList from "@/modules/contact/components/ContactList";
import FeaturedProjects from "./FeaturedProjects";
import RecentPosts from "./RecentPosts";
import { StatsBand, IdentityPath, OrgTimeline, VisionCTA } from "./Showcase";

const SectionSkeleton = () => (
  <div className="animate-pulse space-y-4">
    <div className="space-y-2">
      <div className="h-7 w-44 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-4 w-60 rounded-lg bg-neutral-100 dark:bg-neutral-800" />
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-56 rounded-3xl bg-neutral-100 dark:bg-neutral-800"
        />
      ))}
    </div>
  </div>
);

interface HomeProps {
  content?: PageContentMap;
}

/* Susunan rebuild 2026-12:
   Hero -> statistik nyata -> jalur identitas -> karya unggulan ->
   layanan MitraLabs -> keahlian -> jejak organisasi -> kontak ->
   testimoni (bila ada data asli) -> tulisan terbaru -> CTA visi. */
const Home = ({ content }: HomeProps) => {
  return (
    <div className="space-y-16 pb-24 md:pb-12">
      <HeroSection content={content} />

      <StatsBand />

      <IdentityPath />

      <Suspense fallback={<SectionSkeleton />}>
        <FeaturedProjects />
      </Suspense>

      <Services />

      <Suspense
        fallback={
          <div className="animate-pulse space-y-3">
            <div className="h-7 w-36 rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="h-10 w-24 rounded-full bg-neutral-100 dark:bg-neutral-800"
                />
              ))}
            </div>
          </div>
        }
      >
        <HomeSkills />
      </Suspense>

      <OrgTimeline />

      <section id="contact" className="scroll-mt-24">
        <ContactList />
      </section>

      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <RecentPosts />
      </Suspense>

      <VisionCTA />
    </div>
  );
};

export default Home;
