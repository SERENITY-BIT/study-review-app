import { rateLimit } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";
import { getChaptersForSubject } from "@/lib/subjects-data";

export async function POST(req: NextRequest) {
  try {
  // Rate limit: 5/min per IP (expensive: 30 questions)
  const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
  const { ok, remaining } = rateLimit(ip, "generate-review", { windowMs: 60000, max: 5 });
  if (!ok) return NextResponse.json({ error: "请求太频繁，请稍后再试" }, { status: 429, headers: { "X-RateLimit-Remaining": "0" } });
    const { subjectName, grade, subjectId } = await req.json();
    const chapters = getChaptersForSubject(subjectId || "");
    const unitNames = chapters.map((c) => c.title).join("、");

    const prompt = `你是一位经验丰富的${grade}${subjectName}老师。请为以下单元内容生成一份综合复习试卷：

科目：${grade}${subjectName}
涵盖单元：${unitNames}

要求：
1. 总共约30道题
2. 题型分布：选择题10道（4个选项A/B/C/D）、填空题8道、判断题6道、简答题6道
3. 难度：基础题40%、中等题40%、提高题20%
4. 覆盖所有上述单元，每个单元至少2道题
5. 每道题都要有正确答案和简要解析
6. 不要出作文类题目

请返回纯 JSON 格式（不要包含markdown代码块标记），格式如下：
{
  "questions": [
    {
      "id": 1,
      "type": "选择题",
      "question": "题目内容",
      "options": ["A. 选项一", "B. 选项二", "C. 选项三", "D. 选项四"],
      "answer": "A",
      "explanation": "解析说明"
    },
    {
      "id": 2,
      "type": "填空题",
      "question": "题目内容（用______表示填空处）",
      "options": [],
      "answer": "正确答案",
      "explanation": "解析说明"
    }
  ]
}`;

    // 调用 DeepSeek
    const aiRes = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY || ""}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "你是一位专业的K12教师，擅长出题。只返回纯JSON，不要包含任何markdown代码块标记。" },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 8192,
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error("DeepSeek error:", errText);
      return NextResponse.json({ error: "AI调用失败" }, { status: 500 });
    }

    const aiData = await aiRes.json();
    const content = aiData.choices?.[0]?.message?.content || "";
    
    // 尝试解析 JSON
    let jsonStr = content.trim();
    // 移除可能的 markdown 代码块标记
    jsonStr = jsonStr.replace(/^```(?:json)?\s*\n?/i, "").replace(/\n?```\s*$/, "");
    
    let parsed;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      // 尝试提取 JSON 对象
      const match = jsonStr.match(/\{[\s\S]*\}/);
      if (match) parsed = JSON.parse(match[0]);
      else return NextResponse.json({ error: "AI返回格式异常" }, { status: 500 });
    }

    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Generate review error:", err);
    return NextResponse.json({ error: err.message || "生成失败" }, { status: 500 });
  }
}