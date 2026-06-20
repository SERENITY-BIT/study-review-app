export interface SunProgress {
  subjectId: string;
  completedSections: string[]; // section identifiers: "chapterId::sectionTitle"
  totalSections: number;
}

function loadAll(): Record<string, SunProgress> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem("sun-progress") || "{}"); } catch { return {}; }
}

function saveAll(data: Record<string, SunProgress>) {
  if (typeof window === "undefined") return;
  localStorage.setItem("sun-progress", JSON.stringify(data));
}

export function markSectionDone(subjectId: string, chapterId: string, sectionTitle: string, totalSections: number) {
  const key = chapterId + "::" + sectionTitle;
  const all = loadAll();
  if (!all[subjectId]) {
    all[subjectId] = { subjectId, completedSections: [], totalSections };
  }
  all[subjectId].totalSections = totalSections;
  if (!all[subjectId].completedSections.includes(key)) {
    all[subjectId].completedSections.push(key);
  }
  saveAll(all);
}

export function getSunProgress(subjectId: string): SunProgress | null {
  return loadAll()[subjectId] || null;
}

/** Returns sunshine count = completed sections, suns = floor(count/10), sunflower = all done */
export function getSunStats(subjectId: string, totalSections: number) {
  const p = getSunProgress(subjectId);
  const done = p?.completedSections?.length || 0;
  const total = p?.totalSections || totalSections;
  const smallSuns = done % 10;
  const bigSuns = Math.floor(done / 10);
  const sunflower = done >= total && total > 0;
  return { done, total, smallSuns, bigSuns, sunflower };
}

export function getAllSunStats(): Record<string, { done: number; total: number; sunflower: boolean }> {
  const all = loadAll();
  const result: Record<string, { done: number; total: number; sunflower: boolean }> = {};
  for (const [id, p] of Object.entries(all)) {
    result[id] = {
      done: p.completedSections.length,
      total: p.totalSections,
      sunflower: p.completedSections.length >= p.totalSections && p.totalSections > 0,
    };
  }
  return result;
}