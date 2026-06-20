import { NextRequest, NextResponse } from "next/server";
import { chat } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { exercise, studentAnswer } = await req.json();
    if (!exercise || !studentAnswer) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (exercise.type === "essay") {
      // Grade essay by style, elements, fluency
      const prompt = `你是一位语文老师。请批改以下作文题的学生作答。

题目：${exercise.question}
参考答案要点：${exercise.answer}
学生作答：${studentAnswer}

请从以下三个维度评价：
1. 文体规范（是否符合要求的文体格式）
2. 写作要素（立意、结构、内容、语言）
3. 流畅度（语句通顺度、逻辑连贯性）

最后给出：是否正确（作文无标准答案，只要基本合格即可判定正确）、具体评语。回复格式：CORRECT|INCORRECT|评语`;

      const result = await chat([{ role: "user", content: prompt }]);
      const correct = result.startsWith("CORRECT");
      const feedback = result.replace(/^(CORRECT|INCORRECT)\|?/, "").trim();

      return NextResponse.json({ correct, feedback });
    }

    if (exercise.type === "recitation") {
      // Recitation: check key content matching
      const prompt = `请比对以下背诵题的参考答案和学生作答。
参考答案：${exercise.answer}
学生作答：${studentAnswer}
判断学生是否基本正确（允许少量遗漏或用词差异），给出评语。回复格式：CORRECT|INCORRECT|评语`;

      const result = await chat([{ role: "user", content: prompt }]);
      const correct = result.startsWith("CORRECT");
      const feedback = result.replace(/^(CORRECT|INCORRECT)\|?/, "").trim();

      return NextResponse.json({ correct, feedback });
    }

    // Choice & fill_blank: exact matching
    if (exercise.type === "choice") {
      const correct = studentAnswer.trim().toUpperCase() === exercise.answer.trim().toUpperCase();
      return NextResponse.json({
        correct,
        feedback: correct
          ? "回答正确！"
          : `正确答案是 ${exercise.answer}。${exercise.answer === "A" ? "请注意审题，仔细分析每个选项。" : "建议回顾相关知识点。"}`,
      });
    }

    // fill_blank / short_answer
    const prompt = `请比对以下题目的参考答案和学生作答。
题目：${exercise.question}
参考答案：${exercise.answer}
学生作答：${studentAnswer}
判断是否正确（近义或部分正确也算正确），给出评语。回复格式：CORRECT|INCORRECT|评语`;

    const result = await chat([{ role: "user", content: prompt }]);
    const correct = result.startsWith("CORRECT");
    const feedback = result.replace(/^(CORRECT|INCORRECT)\|?/, "").trim();

    return NextResponse.json({ correct, feedback });
  } catch (err: any) {
    console.error("Grade exercise error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
