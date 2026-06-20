import { NextRequest, NextResponse } from "next/server";
import { answerQuestion } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { question, subjectName, grade } = await req.json();
    if (!question) return NextResponse.json({ error: "Missing question" }, { status: 400 });

    const answer = await answerQuestion(subjectName || "未知科目", grade || "未知年级", question);
    return NextResponse.json({ answer });
  } catch (err: any) {
    console.error("Chat error:", err.message);
    // Log error
    try {
      await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/error_logs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}`,
        },
        body: JSON.stringify({
          source: "api_chat",
          level: "error",
          message: err.message,
        }),
      });
    } catch {}
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
