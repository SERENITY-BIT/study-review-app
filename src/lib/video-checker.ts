import { supabase } from "./supabase";
import axios from "axios";

export async function checkVideoStatus(url: string): Promise<"active" | "broken"> {
  try {
    const res = await axios.head(url, { timeout: 10000, maxRedirects: 5 });
    return res.status < 400 ? "active" : "broken";
  } catch {
    return "broken";
  }
}

export async function checkAllVideos(): Promise<void> {
  const { data: chapters } = await supabase
    .from("chapters")
    .select("id, video_url, video_status")
    .not("video_url", "is", null);

  if (!chapters) return;

  for (const ch of chapters) {
    try {
      const status = await checkVideoStatus(ch.video_url!);
      if (status !== ch.video_status) {
        await supabase.from("error_logs").insert({
          source: "video_checker",
          level: status === "broken" ? "warning" : "info",
          message: `Video status changed: ${ch.video_url} -> ${status}`,
          chapter_id: ch.id,
        });

        if (status === "broken" && ch.video_status === "active") {
          await supabase.from("video_history").insert({
            chapter_id: ch.id,
            old_url: ch.video_url,
            new_url: "",
            replaced_at: new Date().toISOString(),
            reason: "Link broken - auto detected",
          });
        }

        await supabase.from("chapters").update({
          video_status: status,
          video_checked_at: new Date().toISOString(),
        }).eq("id", ch.id);
      }
    } catch (err: any) {
      await supabase.from("error_logs").insert({
        source: "video_checker",
        level: "error",
        message: `Check failed for ${ch.video_url}: ${err.message}`,
        chapter_id: ch.id,
      });
    }
  }
}
