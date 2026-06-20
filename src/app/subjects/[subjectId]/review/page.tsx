"use client";

import { useParams, useRouter } from "next/navigation";
import { ALL_SUBJECTS } from "@/lib/subjects-data";
import { useState } from "react";
import { ArrowLeft, Loader2, Sparkles, BookOpen, RefreshCw } from "lucide-react";
import Link from "next/link";

interface ReviewQuestion {
  id: number;
  type: string;
  question: string;
  options?: string[];
  answer?: string;
  explanation?: string;
}

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const subjectId = params.subjectId as string;
  const subject = ALL_SUBJECTS.find((s) => s.id === subjectId);

  const [questions, setQuestions] = useState<ReviewQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [studentAnswers, setStudentAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string>("");

  const handleGenerate = async () => {
    setLoading(true);
    setShowAnswers(false);
    setSubmitted(false);
    setAiFeedback("");
    setStudentAnswers({});
    try {
      const res = await fetch("/api/generate-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId,
          subjectName: subject?.name || "",
          grade: subject?.grade || "",
        }),
      });
      const data = await res.json();
      if (data.questions) setQuestions(data.questions);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    // Build a simple feedback based on comparing answers
    let correct = 0;
    let total = 0;
    questions.forEach((q) => {
      if (q.answer) {
        total++;
        const userAns = (studentAnswers[q.id] || "").trim();
        const correctAns = q.answer.trim();
        if (userAns && userAns === correctAns) correct++;
      }
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    if (pct >= 90) setAiFeedback(`很棒！你答对了 ${correct}/${total} 题（${pct}%），掌握了大部分知识点，继续保持！`);
    else if (pct >= 60) setAiFeedback(`还可以，答对了 ${correct}/${total} 题（${pct}%）。建议回顾薄弱单元，重点复习错题涉及的知识点。`);
    else if (total > 0) setAiFeedback(`答对了 ${correct}/${total} 题（${pct}%），基础还需加强。建议逐个单元重新复习，理解核心概念后再来挑战。`);
    else setAiFeedback(`请先填写答案再提交。`);
  };

  const setAnswer = (qid: number, val: string) => {
    setStudentAnswers((prev) => ({ ...prev, [qid]: val }));
  };

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-700">科目未找到</h2>
          <button onClick={() => router.push("/")} className="btn-primary mt-4">返回首页</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <button onClick={() => router.push(`/subjects/${subjectId}`)} className="flex items-center gap-1 text-amber-100 hover:text-white mb-3 transition-colors">
            <ArrowLeft className="w-4 h-4" />返回单元列表
          </button>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{subject.icon}</span>
            <div>
              <h1 className="text-2xl font-bold">{subject.name} · 综合复习</h1>
              <p className="text-amber-100">{subject.grade} · 全册知识点综合检测</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!loading && questions.length === 0 && (
          <div className="text-center py-16">
            <Sparkles className="w-16 h-16 text-amber-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">准备生成综合复习题</h2>
            <p className="text-gray-500 mb-6">将生成约30道题目，涵盖选择题、填空题、判断题、简答题等多种题型</p>
            <button onClick={handleGenerate} className="btn-primary px-8 py-3 text-lg">
              <Sparkles className="w-5 h-5 inline mr-2" />
              生成复习题
            </button>
          </div>
        )}

        {loading && (
          <div className="text-center py-16">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-500">AI 正在生成综合复习题，请稍候...</p>
          </div>
        )}

        {questions.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800">共 {questions.length} 道题</h2>
              <div className="flex gap-2">
                <button onClick={handleGenerate} disabled={loading} className="btn-secondary text-sm flex items-center gap-1">
                  <RefreshCw className="w-4 h-4" />重新生成
                </button>
                {!submitted && (
                  <button onClick={handleSubmit} className="btn-primary text-sm">提交答案</button>
                )}
              </div>
            </div>

            {aiFeedback && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <p className="font-bold text-amber-800 mb-1">📊 答题结果</p>
                <p className="text-amber-700">{aiFeedback}</p>
              </div>
            )}

            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div key={q.id} className="card p-5">
                  <div className="flex items-start gap-3">
                    <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded">{q.type}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-3">{idx + 1}. {q.question}</p>

                      {q.options && q.options.length > 0 ? (
                        <div className="space-y-1.5 ml-2">
                          {q.options.map((opt, oi) => (
                            <label key={oi} className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                              submitted && q.answer && studentAnswers[q.id] === opt[0]
                                ? (opt[0] === q.answer ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200")
                                : "hover:bg-gray-50"
                            }`}>
                              <input
                                type="radio"
                                name={`q${q.id}`}
                                value={opt[0]}
                                checked={studentAnswers[q.id] === opt[0]}
                                onChange={(e) => setAnswer(q.id, e.target.value)}
                                disabled={submitted}
                                className="accent-amber-500"
                              />
                              <span className="text-sm text-gray-700">{opt}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          placeholder="请输入答案..."
                          value={studentAnswers[q.id] || ""}
                          onChange={(e) => setAnswer(q.id, e.target.value)}
                          disabled={submitted}
                          className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                            submitted && q.answer
                              ? (studentAnswers[q.id]?.trim() === q.answer.trim() ? "border-green-300 bg-green-50" : "border-red-300 bg-red-50")
                              : "border-gray-200"
                          }`}
                        />
                      )}

                      {submitted && q.answer && (
                        <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-700"><strong>正确答案：</strong>{q.answer}</p>
                          {q.explanation && (
                            <p className="text-sm text-blue-600 mt-1"><strong>解析：</strong>{q.explanation}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}