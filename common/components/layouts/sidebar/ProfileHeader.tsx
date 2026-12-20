"use client";

import { createClient } from "@/common/utils/client";

import Link from "next/link";
import { MdVerified as VerifiedIcon } from "react-icons/md";
import useSWR from "swr";
import { useEffect, useState } from "react";

import Tooltip from "../../elements/Tooltip";
import Image from "../../elements/Image";
import { fetcher } from "@/services/fetcher";
import cn from "@/common/libs/clsxm";

interface ProfileHeaderProps {
  expandMenu: boolean;
  imageSize: number;
}

const DEFAULT_AVATAR = "/profile.webp";

const ProfileHeader = ({ expandMenu, imageSize }: ProfileHeaderProps) => {
  const { data, mutate } = useSWR("/api/profile", fetcher);
  const [user, setUser] = useState<any>(null);
  
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: unknown, session: unknown) => {
      setUser((session as any)?.user ?? null);
    });

    const channel = supabase
      .channel('profile-changes-header')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'Profile' }, () => mutate())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profile' }, () => mutate())
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      subscription.unsubscribe();
    };
  }, [mutate, supabase]);
  
  const fetchedAvatar = data?.avatarUrl || DEFAULT_AVATAR;
  const avatarUrl = fetchedAvatar.includes("github.com") ? DEFAULT_AVATAR : fetchedAvatar;
  const fullName = data?.fullName || "Ridho Robbi Pasi";
  const username = data?.username || "@ridhopasii";

  return (
    <div className="flex w-auto lg:w-full flex-col items-start lg:items-center">
      
      {/* Avatar Container with responsive styling */}
      <div className="relative mt-0 lg:mt-2 flex flex-row lg:flex-col items-center gap-3 lg:gap-0 w-full lg:w-auto">
        <Image
          src={avatarUrl}
          width={expandMenu ? 80 : imageSize * 1}
          height={expandMenu ? 80 : imageSize * 1}
          alt={fullName}
          className="border hairline"
          rounded="rounded-full"
        />
        
        {/* Name and Verification Badge */}
        <div className="flex flex-col items-start lg:items-center lg:mt-3 w-full lg:w-auto">
          <Link href="/" passHref className="hover:opacity-80 transition-opacity">
            <h2 className="flex items-center gap-1.5 text-base lg:text-lg font-medium text-neutral-900 dark:text-neutral-50 whitespace-nowrap">
              {fullName}
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.dispatchEvent(new CustomEvent("open-private-hub"));
                }}
                className="flex cursor-pointer items-center"
                title="Private Hub"
              >
                <VerifiedIcon className="shrink-0 text-forest-600 dark:text-forest-400" size={16} />
              </span>
            </h2>
          </Link>

          {/* Username */}
          <div className="text-xs lg:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5 lg:mt-0.5">
            {username}
          </div>
        </div>
      </div>
      <p className="mt-3 hidden items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400 lg:flex">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-forest-500" />
        Terbuka untuk kolaborasi
      </p>
    </div>
  );
};

export default ProfileHeader;
