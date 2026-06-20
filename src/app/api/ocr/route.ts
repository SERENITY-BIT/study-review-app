import { NextRequest, NextResponse } from "next/server";
import { recognizeHandwriting } from "@/lib/baidu-ocr";
import { gradeHomework } from "@/lib/deepseek";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, chapterId } = await req.json();
    if (!imageBase64) return NextResponse.json({ error: "Missing image" }, { status: 400 });

    // Step 1: OCR
    let ocrText = "";
    try {
      ocrText = await recognizeHandwriting(imageBase64);
    } catch (ocrErr: any) {
      ocrText = "[OCR识别失败: " + (ocrErr.message || "unknown") + "]";
    }

    // Step 2: Get exercises for this chapter to grade against
    const { data: exercises } = await supabase
      .from("exercises")
      .select("*")
      .eq("chapter_id", chapterId)
      .order("sort_order");

    const lines: string[] = [];
    if (exercises) {
      for (let i = 0; i < exercises.length; i++) {
        const e = exercises[i] as any;
        lines.push((i + 1) + ". [" + e.type + "] " + e.question + " (参考答案: " + e.answer + ")");
      }
    }
    const exercisesStr = lines.join("\n") || "暂无题目数据";

    // Step 3: Grade with DeepSeek
    let feedback = "";
    try {
      const { data: chapter } = await supabase.from("chapters").select("title, subject_id").eq("id", chapterId).single();
      const subjectName = chapter?.subject_id || "未知";

      feedback = await gradeHomework(
        subjectName,
        "学生",
        chapter?.title || "",
        exercisesStr,
        ocrText
      );
    } catch (gradeErr: any) {
      feedback = "批改失败: " + (gradeErr.message || "unknown");
    }

    return NextResponse.json({ ocrText, feedback });
  } catch (err: any) {
    console.error("OCR route error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}