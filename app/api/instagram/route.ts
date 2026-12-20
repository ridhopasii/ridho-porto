import { NextResponse } from "next/server";
import { getInstagramMedia } from "@/services/instagram";

export const dynamic = "force-dynamic";

// Tanpa token Instagram yang valid, kembalikan daftar kosong. Sebelumnya
// route ini menampilkan foto Unsplash dan caption karangan sebagai feed
// Instagram Ridho.
export async function GET() {
  try {
    const response = await getInstagramMedia();
    return NextResponse.json({
      success: true,
      data: response?.data || [],
      isMock: false,
    });
  } catch {
    return NextResponse.json({ success: true, data: [], isMock: false });
  }
}
