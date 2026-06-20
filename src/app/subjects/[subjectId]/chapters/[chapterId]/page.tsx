"use client";

import { useParams, useSearchParams } from "next/navigation";
import { ALL_SUBJECTS, getChaptersForSubject, ChapterWithQuery } from "@/lib/subjects-data";
import Link from "next/link";
import { ArrowLeft, Loader2, Camera, RefreshCw, FileText, Lightbulb, AlertCircle, Clock, Trash2 } from "lucide-react";
import { Suspense, useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { markSectionDone } from "@/lib/sun-progress";
import { Exercise } from "@/types";

interface HistoryEntry {
  sectionTitle: string;
  chapterTitle: string;
  date: string;
  exercises: Exercise[];
}

function loadHistory(chapterId: string): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("hw-history-" + chapterId) || "[]"); } catch { return []; }
}
function saveHistory(chapterId: string, entries: HistoryEntry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("hw-history-" + chapterId, JSON.stringify(entries.slice(0, 20)));
}

function ChapterPageInner() {
  const params = useParams();
  const subjectId = params.subjectId as string;
  const chapterId = params.chapterId as string;
  const searchParams = useSearchParams();
  const sectionTitle = searchParams.get("section") || "";

  const subject = ALL_SUBJECTS.find((s) => s.id === subjectId);
  const [chapter, setChapter] = useState<ChapterWithQuery | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [generating, setGenerating] = useState(false);
  const [autoGenDone, setAutoGenDone] = useState(false);

  // History
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // OCR Homework
  const [preview, setPreview] = useState<string | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState<{ score: number; totalScore: number; details: { questionIndex: number; correct: boolean; score: number; explanation: string }[]; overallComment: string } | null>(null);
  const [ocrText, setOcrText] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const chapters = getChaptersForSubject(subjectId);
    const found = chapters.find((c) => c.id === chapterId);
    if (found) setChapter(found);

    supabase.from("chapters").select("*").eq("id", chapterId).single().then(({ data }) => {
      if (data) setChapter(data as any);
    });

    setHistory(loadHistory(chapterId));
  }, [subjectId, chapterId]);

  // Auto-generate + save to history
  useEffect(() => {
    if (chapter && !autoGenDone) {
      setAutoGenDone(true);
      // Check if already in history
      const hist = loadHistory(chapterId);
      const key = sectionTitle || chapter.title;
      const existing = hist.find((h) => h.sectionTitle === key);
      if (existing && existing.exercises.length > 0) {
        setExercises(existing.exercises);
        markCurrentDone();
      } else {
        handleGenerateExercises();
      }
    }
  }, [chapter]);


  const markCurrentDone = () => {
    if (!chapter || !subject) return;
    const key = sectionTitle || chapter.title;
    // Count total sections for this subject's chapter
    const allChapters = getChaptersForSubject(subjectId);
    let totalSections = 0;
    allChapters.forEach((ch) => {
      if (ch.sections && ch.sections.length > 0) totalSections += ch.sections.length;
      else totalSections += 1; // chapter itself counts as 1
    });
    markSectionDone(subjectId, chapterId, key, totalSections);
  };


  const handleGenerateExercises = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate-exercises", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterTitle: chapter?.title || "",
          sectionTitle: sectionTitle,
          subjectName: subject?.name || "",
          grade: subject?.grade || "",
          chapterId,
        }),
      });
      const data = await res.json();
      if (data.exercises) {
        setExercises(data.exercises);
        markCurrentDone();
        // Save to history
        const key = sectionTitle || chapter?.title || "";
        const hist = loadHistory(chapterId).filter((h) => h.sectionTitle !== key);
        const entry: HistoryEntry = {
          sectionTitle: key,
          chapterTitle: chapter?.title || "",
          date: new Date().toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }),
          exercises: data.exercises,
        };
        const updated = [entry, ...hist];
        saveHistory(chapterId, updated);
        setHistory(updated);
      }
    } catch (err) {
      console.error("Generate error:", err);
    }
    setGenerating(false);
  };

  const loadFromHistory = (entry: HistoryEntry) => {
    setExercises(entry.exercises);
    setGradeResult(null);
    setPreview(null);
  };

  const clearHistory = () => {
    saveHistory(chapterId, []);
    setHistory([]);
  };

  // Photo → instant grade (no visible upload step)
  const handleFile = async (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    setGrading(true);
    setGradeResult(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("chapterId", chapterId);

      const uploadRes = await fetch("/api/upload-homework", { method: "POST", body: formData });
      const { imageUrl, error: uploadErr } = await uploadRes.json();
      if (uploadErr) throw new Error(uploadErr);

      const gradeRes = await fetch("/api/ocr/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl, chapterId, subjectName: subject?.name || "", grade: subject?.grade || "", chapterTitle: chapter?.title || "", sectionTitle }),
      });
      const result = await gradeRes.json();
      setOcrText(result.ocrText || "");
      if (result.grade) {
        setGradeResult(result.grade);
      } else {
        setGradeResult({ score: 0, totalScore: 100, details: [], overallComment: result.feedback || result.error || "批改完成" });
      }
    } catch (err: any) {
      console.error("Grade error:", err);
      alert("批改失败: " + (err.message || "未知错误"));
    }
    setGrading(false);
  };

  if (!chapter || !subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  const displayTitle = sectionTitle ? `${chapter.title} › ${sectionTitle}` : chapter.title;
  const answerTemplate = exercises.length > 0
    ? exercises.map((_, i) => `${i + 1}. ______`).join("\n")
    : "1. ______\n2. ______\n3. ______\n4. ______\n5. ______";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href={`/subjects/${subjectId}`} className="flex items-center gap-1 text-gray-400 hover:text-indigo-600 mb-3 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />返回{subject.name}
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{subject.icon}</span>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{displayTitle}</h1>
              <p className="text-sm text-gray-500">{subject.grade} · {subject.name}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* === LEFT: Main Content === */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* 1. 练习题 */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  课后练习题
                  {generating && <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />}
                </h3>
                <button onClick={handleGenerateExercises} disabled={generating} className="btn-secondary text-sm flex items-center gap-1">
                  {generating ? <><Loader2 className="w-4 h-4 animate-spin" /> 生成中</> : <><RefreshCw className="w-4 h-4" /> 换一批</>}
                </button>
              </div>

              {generating && exercises.length === 0 && (
                <div className="text-center py-12">
                  <Loader2 className="w-10 h-10 text-indigo-400 animate-spin mx-auto mb-3" />
                  <p className="text-gray-500">AI 正在生成练习题...</p>
                </div>
              )}

              {!generating && exercises.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">点击"换一批"生成练习题</p>
                </div>
              )}

              {exercises.length > 0 && (
                <div className="space-y-3">
                  {exercises.map((ex, i) => (
                    <div key={ex.id || i} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                          {ex.type === "choice" ? "选择题" : ex.type === "fill_blank" ? "填空题" : ex.type === "short_answer" ? "简答题" : "解答题"}
                        </span>
                        <span className="text-xs text-gray-400">{ex.score}分</span>
                      </div>
                      <p className="text-gray-800 font-medium">{i + 1}. {ex.question}</p>
                      {ex.options && (
                        <div className="mt-2 ml-2 space-y-0.5">
                          {(ex.options as string[]).map((opt, j) => (
                            <p key={j} className="text-sm text-gray-600">{opt}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2. 拍照批改 */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
                <Camera className="w-5 h-5 text-indigo-600" />
                拍照批改
              </h3>

              <div className="mb-4 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-800 text-sm mb-2">答题格式（竖排书写后拍照）</p>
                    <pre className="bg-white rounded-lg p-3 text-sm text-gray-700 font-mono border border-amber-100 whitespace-pre-wrap leading-relaxed">{answerTemplate}</pre>
                    <p className="text-xs text-amber-600 mt-2">在纸上按此格式竖向书写，标清题号，拍照即改</p>
                  </div>
                </div>
              </div>

              <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} />

              {!preview && (
                <button onClick={() => fileRef.current?.click()} disabled={grading}
                  className="w-full py-10 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 hover:border-indigo-400 hover:text-indigo-500 transition-colors flex flex-col items-center gap-2">
                  <Camera className="w-10 h-10" />
                  <span className="font-medium">{grading ? "正在批改..." : "点击拍照或选择照片"}</span>
                  <span className="text-xs">拍完即改，无需手动上传</span>
                </button>
              )}

              {preview && (
                <div className="space-y-3">
                  <img src={preview} alt="作业照片" className="w-full rounded-xl border" />
                  {grading && (
                    <div className="text-center py-4">
                      <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mx-auto mb-2" />
                      <p className="text-sm text-gray-500">AI 正在批改...</p>
                    </div>
                  )}
                  {!grading && (
                    <button onClick={() => fileRef.current?.click()} className="btn-secondary text-sm w-full">重新拍照</button>
                  )}
                </div>
              )}
            </div>

            {/* 3. 批改结果 */}
            {gradeResult && (
              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />批改结果
                </h3>
                <div className="text-center mb-6 p-4 bg-indigo-50 rounded-xl">
                  <div className="text-3xl font-bold text-indigo-600">{gradeResult.score} / {gradeResult.totalScore}</div>
                  <p className="text-sm text-gray-500 mt-1">总分</p>
                </div>
                {ocrText && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">OCR识别：</p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{ocrText}</p>
                  </div>
                )}
                {gradeResult.details.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {gradeResult.details.map((d, i) => (
                      <div key={i} className={`p-3 rounded-lg ${d.correct ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">第 {d.questionIndex + 1} 题</span>
                          <span className={`text-sm font-bold ${d.correct ? "text-green-600" : "text-red-600"}`}>{d.correct ? "✓" : "✗"} {d.score}分</span>
                        </div>
                        {d.explanation && (
                          <div className="mt-2 p-2 bg-white rounded">
                            <p className="text-xs text-indigo-500 font-medium mb-1">解题思路：</p>
                            <p className="text-sm text-gray-700">{d.explanation}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {gradeResult.overallComment && (
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-xs text-yellow-600 font-medium mb-1">总体评价：</p>
                    <p className="text-sm text-gray-700">{gradeResult.overallComment}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* === RIGHT: History Sidebar === */}
          <div className="lg:w-72 shrink-0">
            <div className="card sticky top-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />历史作业
                </h3>
                {history.length > 0 && (
                  <button onClick={clearHistory} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1">
                    <Trash2 className="w-3 h-3" />清空
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-gray-400">生成的作业会自动保存在这里</p>
              ) : (
                <div className="space-y-1.5 max-h-[60vh] overflow-y-auto">
                  {history.map((entry, i) => (
                    <button
                      key={i}
                      onClick={() => loadFromHistory(entry)}
                      className={`w-full text-left p-2.5 rounded-lg text-sm transition-colors ${
                        entry.sectionTitle === (sectionTitle || chapter?.title || "")
                          ? "bg-indigo-50 border border-indigo-200"
                          : "hover:bg-gray-50 border border-transparent"
                      }`}
                    >
                      <p className="font-medium text-gray-800 truncate">{entry.sectionTitle}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {entry.date} · {entry.exercises.length}题
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function ChapterPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-20 text-center"><p className="text-gray-500">加载中...</p></div>}>
      <ChapterPageInner />
    </Suspense>
  );
}