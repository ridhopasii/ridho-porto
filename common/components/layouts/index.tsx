"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import { LazyMotion, domMax } from "framer-motion";
import ChatButton from "../../../modules/chat/components/ChatButton";
import PrivateHubButton from "../../../modules/dashboard/components/PrivateHubButton";

import Sidebar from "./sidebar";
import AdminLayout from "../../../modules/dashboard/components/admin/AdminLayout";


const Notif = dynamic(() => import("../elements/Notif"), { ssr: false });

interface LayoutsProps {
  children: React.ReactNode;
}

const Layouts = ({ children }: LayoutsProps) => {
  const pathname = usePathname();

  const isShowChatButton = pathname !== "/chat" && !pathname.endsWith("/dashboard");
  const isStandalonePage = pathname.endsWith("/links");
  const isAdminPage = pathname.includes("/admin");
  const isPrivateHubPage = pathname.includes("/private-hub");

  if (isAdminPage) {
    return <AdminLayout>{children}</AdminLayout>;
  }

  // Private hub manages its own layout
  if (isPrivateHubPage) {
    return <>{children}</>;
  }

  if (isStandalonePage) {
    return <LazyMotion features={domMax}>{children}</LazyMotion>;
  }

  return (
    <LazyMotion features={domMax}>
      <div className="relative mx-auto max-w-7xl lg:px-12">
        {/* Ambient brand backdrop: emerald + emas, sangat halus */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-forest-400/15 blur-3xl dark:bg-forest-500/15" />
          <div className="absolute bottom-[-20%] left-[-8%] h-[420px] w-[420px] rounded-full bg-primary-300/20 blur-3xl dark:bg-primary-500/10" />
          <div className="bg-grid-brand absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        </div>
        <div className="mx-auto flex flex-col lg:flex-row lg:gap-8 lg:py-8">
          <Sidebar />
          <main className="relative w-full max-w-[854px] transition-all duration-300 lg:w-4/5">
            {/* Elegant glass container for the main content */}
            <div className="min-h-screen w-full rounded-[2rem] border border-forest-900/10 bg-white/60 p-4 shadow-[0_30px_80px_-40px_rgb(7_35_26/0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-900/50 md:p-8">
              {children}
            </div>
          </main>
        </div>
        <Notif />
        {isShowChatButton && <ChatButton />}
        <PrivateHubButton />
      </div>
    </LazyMotion>
  );
};

export default Layouts;

