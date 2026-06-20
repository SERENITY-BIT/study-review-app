"use client";

import { useState, useEffect } from "react";
import { SUBJECTS_GRADE7, SUBJECTS_GRADE8, SUBJECTS_GRADE9, SUBJECTS_GRADE10, SUBJECTS_GRADE11, SUBJECTS_GRADE12 } from "@/lib/subjects-data";
import { getAllSunStats } from "@/lib/sun-progress";
import Link from "next/link";
import { ChevronRight, Sun } from "lucide-react";

type Grade = "grade7" | "grade8" | "grade9" | "grade10" | "grade11" | "grade12";

const TABS: { key: Grade; label: string; level: string }[] = [
  { key: "grade7", label: "初一", level: "初中" },
  { key: "grade8", label: "初二", level: "初中" },
  { key: "grade9", label: "初三", level: "初中" },
  { key: "grade10", label: "高一", level: "高中" },
  { key: "grade11", label: "高二", level: "高中" },
  { key: "grade12", label: "高三", level: "高中" },
];

const SUBJECTS_MAP: Record<Grade, typeof SUBJECTS_GRADE7> = {
  grade7: SUBJECTS_GRADE7,
  grade8: SUBJECTS_GRADE8,
  grade9: SUBJECTS_GRADE9,
  grade10: SUBJECTS_GRADE10,
  grade11: SUBJECTS_GRADE11,
  grade12: SUBJECTS_GRADE12,
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<Grade>("grade7");
  const subjects = SUBJECTS_MAP[activeTab] || [];
  const [allSun, setAllSun] = useState<Record<string, { done: number; total: number; sunflower: boolean }>>({});

  useEffect(() => {
    setAllSun(getAllSunStats());
    const t = setInterval(() => setAllSun(getAllSunStats()), 3000);
    return () => clearInterval(t);
  }, []);

  const juniorTabs = TABS.filter((t) => t.level === "初中");
  const seniorTabs = TABS.filter((t) => t.level === "高中");
  const sunflowerCount = subjects.filter((s) => allSun[s.id]?.sunflower).length;

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">📚 学习复习助手</h1>
          <p className="text-indigo-200">广州中小学全科复习平台 · 课后作业 · AI批改答疑</p>
        </div>
      </header>

      {/* Tab switcher */}
      <div className="max-w-6xl mx-auto px-4 -mt-1">
        <div className="space-y-2">
          <div className="flex gap-1 bg-white rounded-xl shadow-sm p-1 inline-flex flex-wrap">
            {juniorTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  activeTab === tab.key ? "bg-indigo-600 text-white shadow" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1 bg-white rounded-xl shadow-sm p-1 inline-flex flex-wrap">
            {seniorTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  activeTab === tab.key ? "bg-indigo-600 text-white shadow" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subject grid */}
        {/* Level sun totals */}
        <div className="mb-4 flex gap-4">
          <div className="flex-1 p-3 bg-yellow-50 rounded-xl border border-amber-200 text-center">
            <p className="text-xs text-amber-600 font-medium">初中阳光</p>
            <p className="text-lg font-bold text-amber-700">
              {(() => {
                const jr = juniorTabs.flatMap((t) => SUBJECTS_MAP[t.key] || []);
                let total = 0;
                jr.forEach((s) => { const st = allSun[s.id]; if (st) total += st.done; });
                return total;
              })()} ☀
            </p>
          </div>
          <div className="flex-1 p-3 bg-orange-50 rounded-xl border border-orange-200 text-center">
            <p className="text-xs text-orange-600 font-medium">高中阳光</p>
            <p className="text-lg font-bold text-orange-700">
              {(() => {
                const sr = seniorTabs.flatMap((t) => SUBJECTS_MAP[t.key] || []);
                let total = 0;
                sr.forEach((s) => { const st = allSun[s.id]; if (st) total += st.done; });
                return total;
              })()} ☀
            </p>
          </div>
        </div>
      <main className="max-w-6xl mx-auto px-4 py-8">
        {subjects.length > 0 && (
          <div className="mb-6 p-3 bg-yellow-50 rounded-xl border border-amber-200 flex items-center gap-2 text-sm">
            <Sun className="w-5 h-5 text-amber-500" />
            <span className="text-amber-700">
              {sunflowerCount}/{subjects.length} 科已绽放 🌻
            </span>
          </div>
        )}
        {subjects.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p>该年级科目数据正在补充中...</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/subjects/${subject.id}`}
              className="card hover:shadow-md hover:-translate-y-0.5 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">
                    {subject.icon}
                    {allSun[subject.id]?.sunflower && <span className="text-lg animate-bounce ml-0.5">🌻</span>}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{subject.name}</h3>
                    <p className="text-sm text-gray-500">{subject.grade}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-500 transition-colors" />
              </div>
              <p className="text-sm text-gray-600 mt-3">{subject.description}</p>
            </Link>
          ))}
        </div>
      </main>

      <footer className="text-center py-8 text-sm text-gray-400">
        学习复习助手 · 广州中小学教材 · 人教版
      </footer>
    </div>
  );
}