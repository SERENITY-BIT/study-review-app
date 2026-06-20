import { rateLimit } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
  // Rate limit: 20/min per IP
  const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
  const { ok, remaining } = rateLimit(ip, "ocr-grade", { windowMs: 60000, max: 20 });
  if (!ok) return NextResponse.json({ error: "请求太频繁，请稍后再试" }, { status: 429, headers: { "X-RateLimit-Remaining": "0" } });
    const { imageUrl, chapterId, subjectName, grade, chapterTitle } = await req.json();
    if (!imageUrl || !chapterId) {
      return NextResponse.json({ error: "Missing imageUrl or chapterId" }, { status: 400 });
    }

    // Step 1: Call Baidu OCR
    let ocrText = "";
    try {
      const tokenRes = await fetch(
        "https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=" +
          process.env.BAIDU_OCR_API_KEY +
          "&client_secret=" +
          process.env.BAIDU_OCR_SECRET_KEY
      );
      const tokenData = await tokenRes.json();
      const accessToken = tokenData.access_token;

      if (accessToken) {
        // Download image from Supabase
        const imgRes = await fetch(imageUrl);
        const imgBuffer = await imgRes.arrayBuffer();
        const imgBase64 = Buffer.from(imgBuffer).toString("base64");

        const ocrRes = await fetch(
          "https://aip.baidubce.com/rest/2.0/ocr/v1/handwriting?access_token=" + accessToken,
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "image=" + encodeURIComponent(imgBase64),
          }
        );
        const ocrData = await ocrRes.json();
        if (ocrData.words_result) {
          ocrText = ocrData.words_result.map((w: any) => w.words).join("\n");
        } else if (ocrData.error_msg) {
          ocrText = "[OCR error: " + ocrData.error_msg + "]";
        }
      }
    } catch (ocrErr: any) {
      ocrText = "[OCR failed: " + (ocrErr.message || "unknown") + "]";
    }

    // Step 2: Get exercises for grading reference
    const { data: exercises } = await supabase
      .from("exercises")
      .select("*")
      .eq("chapter_id", chapterId)
      .order("sort_order");

    // Step 3: Grade with DeepSeek AI
    let gradeResult = null;
    const deepseekKey = process.env.DEEPSEEK_API_KEY;
    
    if (deepseekKey && ocrText && exercises && exercises.length > 0) {
      const exercisesStr = exercises
        .map((e: any, i: number) => {
          let q = (i + 1) + ". [" + e.type + "] " + (e.question || "");
          if (e.options) q += " Options: " + JSON.stringify(e.options);
          q += " (Answer: " + (e.answer || "") + ", Score: " + (e.score || 5) + ")";
          return q;
        })
        .join("\n");

      const prompt = "You are a teacher grading homework for " + (grade || "") + " " + (subjectName || "") + ", chapter: " + (chapterTitle || "") + ".\n\n" +
        "EXERCISES:\n" + exercisesStr + "\n\n" +
        "STUDENT ANSWERS (via OCR):\n" + ocrText + "\n\n" +
        "Grade each question. Output ONLY valid JSON in this format:\n" +
        '{"score": 85, "totalScore": 100, "details": [{"questionIndex": 0, "correct": true, "score": 5, "explanation": "..."}], "overallComment": "..."}\n' +
        "Rules:\n" +
        "1. For each question, judge if correct, give score, and provide solution explanation in Chinese\n" +
        "2. If OCR text is unclear, do your best to interpret\n" +
        "3. overallComment should be encouraging and point out areas to improve\n" +
        "4. totalScore is the sum of all question max scores";

      try {
        const aiRes = await fetch("https://api.deepseek.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + deepseekKey,
          },
          body: JSON.stringify({
            model: "deepseek-chat",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
            max_tokens: 2048,
          }),
        });
        const aiData = await aiRes.json();
        const content = aiData.choices?.[0]?.message?.content || "";
        
        // Parse JSON from response
        try {
          const jsonMatch = content.match(/\{[\s\S]*\}/);
          gradeResult = JSON.parse(jsonMatch ? jsonMatch[0] : content);
        } catch {
          gradeResult = {
            score: 0,
            totalScore: 100,
            details: [],
            overallComment: content || "批改完成，请查看评语",
          };
        }
      } catch (aiErr: any) {
        console.error("DeepSeek grading error:", aiErr.message);
      }
    }

    if (!gradeResult) {
      // Fallback when no exercises or AI unavailable
      const totalScore = exercises ? exercises.reduce((sum: number, e: any) => sum + (e.score || 5), 0) : 100;
      gradeResult = {
        score: 0,
        totalScore,
        details: exercises ? exercises.map((e: any, i: number) => ({
          questionIndex: i,
          correct: false,
          score: 0,
          explanation: "请参考上方参考答案自行对照",
        })) : [],
        overallComment: "已收到作业。要获得详细智能批改，请先生成练习题后再拍照上传。",
      };
    }

    return NextResponse.json({ ocrText, grade: gradeResult });
  } catch (err: any) {
    console.error("Grade route error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
