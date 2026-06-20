import { NextResponse } from "next/server";
import { checkAllVideos } from "@/lib/video-checker";

export async function GET() {
  try {
    await checkAllVideos();
    return NextResponse.json({ success: true, message: "Video check completed" });
  } catch (err: any) {
    console.error("Check all videos error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
