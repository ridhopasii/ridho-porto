import { cache } from "react";

import { containsTemplateMarker } from "@/common/constants/curated";
import { supabaseServer } from "@/common/libs/supabase-server";

export type PageContentMap = Record<string, string>;

// Frasa positioning lama yang tidak lagi akurat (template/generik).
const STALE_PHRASES = [
  "software engineer yang berfokus",
  "system architect",
  "frontend developer",
  "fullstack developer",
  "open to work",
];

const isStale = (value: string) => {
  const text = value.toLowerCase();
  return (
    containsTemplateMarker(value) ||
    STALE_PHRASES.some((phrase) => text.includes(phrase))
  );
};

export const getPageContent = cache(
  async (page: string, locale: string): Promise<PageContentMap> => {
    try {
      const { data, error } = await supabaseServer
        .from("PageContent")
        .select("key, value")
        .eq("page", page)
        .eq("locale", locale);

      if (error || !data) return {};

      return data.reduce<PageContentMap>((acc, item) => {
        // Nilai sisa template tidak boleh menimpa teks terkurasi di messages/.
        if (item.key && item.value && !isStale(item.value)) {
          acc[item.key] = item.value;
        }
        return acc;
      }, {});
    } catch {
      return {};
    }
  },
);

export const readPageContent = (
  content: PageContentMap | undefined,
  key: string,
  fallback: string,
) => content?.[key]?.trim() || fallback;
