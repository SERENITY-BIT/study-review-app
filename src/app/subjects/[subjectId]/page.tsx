"use client";

import { useParams, useRouter } from "next/navigation";
import { ALL_SUBJECTS, getChaptersForSubject, ChapterWithQuery } from "@/lib/subjects-data";
import { useState, useEffect } from "react";
import { ArrowLeft, FileText, BookOpen, ClipboardList, Play, Sun, Pencil, Check, X, ExternalLink, ChevronDown, ChevronRight } from "lucide-react";
import { getSunStats } from "@/lib/sun-progress";
import Link from "next/link";

const STORAGE_KEY = "study-app-video-links";

function loadVideoLink(subjectId: string): string {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return data[subjectId] || "";
  } catch { return ""; }
}

function saveVideoLink(subjectId: string, url: string) {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (url.trim()) data[subjectId] = url.trim();
    else delete data[subjectId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export default function SubjectPage() {
  const params = useParams();
  const router = useRouter();
  const subjectId = params.subjectId as string;

  const subject = ALL_SUBJECTS.find((s) => s.id === subjectId);
  const [chapters, setChapters] = useState<ChapterWithQuery[]>([]);
  const [videoLink, setVideoLink] = useState("");
  const [editing, setEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [sunStats, setSunStats] = useState({ done: 0, total: 0, smallSuns: 0, bigSuns: 0, sunflower: false });

  useEffect(() => {
    if (subjectId) {
      const chs = getChaptersForSubject(subjectId);
      setChapters(chs);
      setVideoLink(loadVideoLink(subjectId));
      let total = 0;
      chs.forEach((ch: any) => {
        if (ch.sections && ch.sections.length > 0) total += ch.sections.length;
        else total += 1;
      });
      setSunStats(getSunStats(subjectId, total));
    }
  }, [subjectId]);

  const toggleExpand = (chId: string) => {
    setExpanded((prev) => ({ ...prev, [chId]: !prev[chId] }));
  };

  const handleStartEdit = () => { setDraftUrl(videoLink); setEditing(true); };
  const handleSave = () => { saveVideoLink(subjectId, draftUrl); setVideoLink(draftUrl.trim()); setEditing(false); };
  const handleCancel = () => { setDraftUrl(videoLink); setEditing(false); };
  const handleRemove = () => { saveVideoLink(subjectId, ""); setVideoLink(""); setEditing(false); };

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

  const hasAnySections = chapters.some((ch) => ch.sections && ch.sections.length > 0);

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <button onClick={() => router.push("/")} className="flex items-center gap-1 text-indigo-200 hover:text-white mb-3 transition-colors">
            <ArrowLeft className="w-4 h-4" />返回首页
          </button>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{subject.icon}</span>
            <div>
              <h1 className="text-2xl font-bold">{subject.name}</h1>
              <p className="text-indigo-200">{subject.grade} · {subject.description}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* ☀ 阳光值 */}
        <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border border-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sun className="w-6 h-6 text-amber-500" />
              <div>
                <p className="font-bold text-amber-800 text-sm">
                  {sunStats.sunflower ? "🌻 全部完成！" : sunStats.done + "/" + sunStats.total + " 小节已完成"}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {Array.from({ length: sunStats.bigSuns }).map((_, i) => (
                    <span key={"big-" + i} className="text-lg">☀️</span>
                  ))}
                  {Array.from({ length: sunStats.smallSuns }).map((_, i) => (
                    <span key={"small-" + i} className="text-sm">☀</span>
                  ))}
                  {sunStats.done === 0 && <span className="text-xs text-amber-400">完成一小节获得 ☀</span>}
                </div>
              </div>
            </div>
            {sunStats.sunflower && <span className="text-3xl animate-bounce">🌻</span>}
          </div>
          <div className="mt-2 bg-amber-200 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-yellow-400 h-full rounded-full transition-all duration-500"
              style={{ width: (sunStats.total > 0 ? Math.round((sunStats.done / sunStats.total) * 100) : 0) + "%" }} />
          </div>
        </div>
        {/* 学习视频链接区 */}
        <div className="mb-8 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
          {!editing && !videoLink && (
            <button onClick={handleStartEdit} className="flex items-center gap-2 text-sm text-gray-400 hover:text-indigo-600 transition-colors">
              <Play className="w-4 h-4" />添加 B站学习视频合集链接
            </button>
          )}
          {!editing && videoLink && (
            <div className="flex items-center gap-3">
              <Play className="w-5 h-5 text-indigo-500" />
              <a href={videoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-sm">
                学习视频合集 <ExternalLink className="w-3 h-3" />
              </a>
              <button onClick={handleStartEdit} className="text-gray-400 hover:text-gray-600 p-1" title="修改链接">
                <Pencil className="w-4 h-4" />
              </button>
            </div>
          )}
          {editing && (
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-indigo-400 shrink-0" />
              <input type="url" value={draftUrl} onChange={(e) => setDraftUrl(e.target.value)} placeholder="粘贴B站视频合集链接，如 https://www.bilibili.com/video/BV..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" autoFocus onKeyDown={(e) => { if (e.key === "Enter") handleSave(); if (e.key === "Escape") handleCancel(); }} />
              <button onClick={handleSave} className="p-2 text-green-600 hover:bg-green-50 rounded-lg" title="保存"><Check className="w-4 h-4" /></button>
              <button onClick={handleCancel} className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg" title="取消"><X className="w-4 h-4" /></button>
              {videoLink && (<button onClick={handleRemove} className="p-2 text-red-400 hover:bg-red-50 rounded-lg text-xs" title="删除">删除</button>)}
            </div>
          )}
        </div>

        {/* 章节列表 */}
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          {hasAnySections ? "章节列表" : "单元列表"}（共 {chapters.length} 个）
        </h2>
        <div className="space-y-3">
          {chapters.map((ch) => {
            const hasSections = ch.sections && ch.sections.length > 0;
            const isExpanded = expanded[ch.id] !== false; // default expanded
            return (
              <div key={ch.id} className="card overflow-hidden">
                {/* Chapter header */}
                <div className="p-5 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded shrink-0">第 {ch.sort_order} 章</span>
                      <h3 className="font-bold text-gray-900">{ch.title}</h3>
                      {hasSections && (
                        <button onClick={() => toggleExpand(ch.id)} className="text-gray-400 hover:text-gray-600 ml-auto">
                          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                    {ch.description && <p className="text-sm text-gray-500 mt-1">{ch.description}</p>}
                  </div>
                </div>

                {/* Sections */}
                {hasSections && isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50/50 px-5 py-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {ch.sections!.map((sec, si) => (
                        <Link
                          key={si}
                          href={`/subjects/${subjectId}/chapters/${ch.id}?section=${encodeURIComponent(sec)}`}
                          className="flex items-center justify-between px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all text-sm group"
                        >
                          <span className="text-gray-700 truncate flex-1">{si + 1}. {sec}</span>
                          <FileText className="w-3.5 h-3.5 text-gray-300 group-hover:text-indigo-500 shrink-0 ml-2" />
                        </Link>
                      ))}
                    </div>
                    {/* Whole chapter homework link */}
                    <Link
                      href={`/subjects/${subjectId}/chapters/${ch.id}`}
                      className="inline-flex items-center gap-1 mt-3 text-xs text-indigo-500 hover:text-indigo-700"
                    >
                      <FileText className="w-3 h-3" />整章综合作业
                    </Link>
                  </div>
                )}

                {/* No sections: simple homework button */}
                {!hasSections && (
                  <div className="border-t border-gray-100 px-5 py-3">
                    <Link
                      href={`/subjects/${subjectId}/chapters/${ch.id}`}
                      className="btn-primary text-sm flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />课后作业（3-5题）
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 综合复习入口 */}
        <div className="mt-10">
          <Link
            href={`/subjects/${subjectId}/review`}
            className="card bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 hover:border-amber-400 hover:shadow-lg transition-all flex items-center justify-between p-6 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{subject.name} · 综合复习</h3>
                <p className="text-sm text-gray-500 mt-1">涵盖全册所有单元，约30道不同题型，全面检测学习效果</p>
              </div>
            </div>
            <span className="text-amber-600 font-medium text-sm group-hover:translate-x-1 transition-transform">开始复习 →</span>
          </Link>
        </div>
      </main>
    </div>
  );
}