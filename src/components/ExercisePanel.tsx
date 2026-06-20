"use client";

import { useState } from "react";
import { Exercise } from "@/types";
import { CheckCircle, XCircle, Lightbulb, Send, Loader2 } from "lucide-react";

interface ExercisePanelProps {
  exercises: Exercise[];
  chapterId: string;
}

export default function ExercisePanel({ exercises, chapterId }: ExercisePanelProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, { correct: boolean; feedback: string } | null>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [showSubmit, setShowSubmit] = useState(false);

  const handleAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (!showSubmit) setShowSubmit(true);
  };

  const handleSubmit = async (exercise: Exercise) => {
    const exId = String(exercise.id);
    setSubmitting(exId);
    try {
      const res = await fetch("/api/grade-exercise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exercise,
          studentAnswer: answers[exId] || "",
        }),
      });
      const data = await res.json();
      setResults((prev) => ({ ...prev, [exId]: data }));
    } catch (err) {
      console.error("Grade error:", err);
    }
    setSubmitting(null);
  };

  const handleSubmitAll = async () => {
    for (const ex of exercises) {
      const exId = String(ex.id);
      if (answers[exId]) {
        await handleSubmit(ex);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">课后作业</h3>
        {showSubmit && (
          <button onClick={handleSubmitAll} className="btn-primary text-sm">
            一键提交全部
          </button>
        )}
      </div>

      {exercises.length === 0 ? (
        <div className="card text-center text-gray-500 py-12">
          <p>暂未生成作业，请先点击上方按钮生成</p>
        </div>
      ) : (
        exercises.map((ex) => {
          const exId = String(ex.id);
          const result = results[exId];
          return (
            <div key={exId} className="card border-l-4 border-l-indigo-500">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-100 text-indigo-700 mb-2">
                    {ex.type === "choice" && "选择题"}
                    {ex.type === "fill_blank" && "填空题"}
                    {ex.type === "short_answer" && "简答题"}
                    {ex.type === "essay" && "作文题"}
                    {ex.type === "recitation" && "背诵题"}
                    {" · "}{ex.score}分
                  </span>
                  <p className="text-gray-800 font-medium">{ex.question}</p>
                </div>
              </div>

              {ex.type === "choice" && ex.options && (
                <div className="space-y-2 mb-3">
                  {ex.options.map((opt, i) => (
                    <label
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                        answers[exId] === String.fromCharCode(65 + i)
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${exId}`}
                        value={String.fromCharCode(65 + i)}
                        checked={answers[exId] === String.fromCharCode(65 + i)}
                        onChange={(e) => handleAnswer(exId, e.target.value)}
                        className="sr-only"
                      />
                      <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold border-indigo-400 text-indigo-600">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-sm text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {(ex.type === "fill_blank" || ex.type === "short_answer" || ex.type === "recitation") && (
                <input
                  type="text"
                  value={answers[exId] || ""}
                  onChange={(e) => handleAnswer(exId, e.target.value)}
                  placeholder="请输入你的答案..."
                  className="input-field mb-3"
                />
              )}

              {ex.type === "essay" && (
                <textarea
                  value={answers[exId] || ""}
                  onChange={(e) => handleAnswer(exId, e.target.value)}
                  placeholder="请在此写作..."
                  rows={6}
                  className="input-field mb-3 resize-y"
                />
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleSubmit(ex)}
                  disabled={!answers[exId] || submitting === exId}
                  className="btn-secondary text-sm flex items-center gap-1"
                >
                  {submitting === exId ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Send className="w-3 h-3" />
                  )}
                  提交答案
                </button>
              </div>

              {result && (
                <div className={`mt-4 p-4 rounded-lg ${
                  result.correct ? "bg-green-50 border border-green-200" : "bg-amber-50 border border-amber-200"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {result.correct ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-amber-600" />
                    )}
                    <span className={`font-medium ${result.correct ? "text-green-700" : "text-amber-700"}`}>
                      {result.correct ? "回答正确！" : "需要改进"}
                    </span>
                  </div>
                  {result.feedback && (
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <p>{result.feedback}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}