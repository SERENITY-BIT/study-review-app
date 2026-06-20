import { rateLimit } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";
import { generateExercises } from "@/lib/deepseek";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
  // Rate limit: 15/min per IP
  const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
  const { ok, remaining } = rateLimit(ip, "generate-exercises", { windowMs: 60000, max: 15 });
  if (!ok) return NextResponse.json({ error: "请求太频繁，请稍后再试" }, { status: 429, headers: { "X-RateLimit-Remaining": "0" } });
    const { chapterTitle, subjectName, grade, chapterId, sectionTitle } = await req.json();
    if (!chapterTitle || !chapterId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const raw = await generateExercises(sectionTitle ? sectionTitle + "（" + chapterTitle + "）" : chapterTitle, subjectName, grade, 5);

    let exercises: any[];
    try {
      const jsonMatch = raw.match(/\[[\s\S]*\]/);
      exercises = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
      // Remove essay type exercises
      exercises = exercises.filter((ex: any) => ex.type !== "essay");
    } catch {
      exercises = [
        { type: "short_answer", question: "Please summarize the core content of this chapter.", answer: "(Open-ended, reasonable answers accepted)", score: 10 },
        { type: "fill_blank", question: "The chapter \"" + chapterTitle + "\" mainly covers knowledge about ______.", answer: "core concepts of this chapter", score: 5 },
        { type: "choice", question: "Which of the following statements about \"" + chapterTitle + "\" is correct?", options: ["A. To be filled", "B. To be filled", "C. To be filled", "D. To be filled"], answer: "A", score: 5 },
      ];
    }

    // Filter out essay type again (in case fallback generated one)
    exercises = exercises.filter((ex: any) => ex.type !== "essay");

    const toInsert = exercises.map((ex: any, i: number) => ({
      chapter_id: chapterId,
      type: ex.type || "short_answer",
      question: ex.question || "",
      options: ex.options || null,
      answer: ex.answer || "",
      score: ex.score || 5,
      sort_order: i + 1,
    }));

    await supabase.from("exercises").delete().eq("chapter_id", chapterId);
    const { data: inserted, error } = await supabase.from("exercises").insert(toInsert).select();

    if (error) {
      console.error("Insert exercises error:", error);
      return NextResponse.json({ exercises: toInsert });
    }

    return NextResponse.json({ exercises: inserted || toInsert });
  } catch (err: any) {
    console.error("Generate exercises error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
