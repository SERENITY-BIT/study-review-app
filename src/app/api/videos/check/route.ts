import { NextRequest, NextResponse } from "next/server";
import { checkVideoStatus } from "@/lib/video-checker";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { url, chapterId } = await req.json();
    if (!url) return NextResponse.json({ error: "Missing url" }, { status: 400 });

    const status = await checkVideoStatus(url);

    if (chapterId) {
      const prevStatus = await supabase
        .from("chapters")
        .select("video_status")
        .eq("id", chapterId)
        .single();

      if (status === "broken" && prevStatus?.data?.video_status === "active") {
        // Backup old URL
        await supabase.from("video_history").insert({
          chapter_id: chapterId,
          old_url: url,
          new_url: "",
          replaced_at: new Date().toISOString(),
          reason: "Link broken - manual check",
        });
      }

      await supabase
        .from("chapters")
        .update({ video_status: status, video_checked_at: new Date().toISOString() })
        .eq("id", chapterId);
    }

    return NextResponse.json({ status });
  } catch (err: any) {
    console.error("Video check error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
