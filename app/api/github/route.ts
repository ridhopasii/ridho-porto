import { NextResponse } from "next/server";
import { getGithubData } from "@/services/github";

export const dynamic = "force-dynamic";

// Tanpa GITHUB_TOKEN yang valid, kembalikan struktur kosong yang jujur.
// Sebelumnya route ini mengarang kontribusi/follower palsu (mock) yang
// tampil seolah data asli Ridho.
const EMPTY_GITHUB_DATA = {
  followers: { totalCount: 0 },
  following: { totalCount: 0 },
  repositories: { totalCount: 0 },
  pinnedItems: { nodes: [] },
  contributionsCollection: {
    contributionCalendar: {
      colors: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
      totalContributions: 0,
      months: [],
      weeks: [],
    },
  },
};

export const GET = async () => {
  try {
    const response = await getGithubData();
    if (response.status !== 200 || !response.data) {
      return NextResponse.json(EMPTY_GITHUB_DATA, { status: 200 });
    }
    return NextResponse.json(response.data, { status: 200 });
  } catch {
    return NextResponse.json(EMPTY_GITHUB_DATA, { status: 200 });
  }
};
