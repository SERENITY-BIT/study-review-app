export interface Subject {
  id: string;
  name: string;
  icon: string;
  grade_level: "junior" | "senior";
  grade: string;
  semester: number;
  description: string;
  sort_order: number;
}

export interface Chapter {
  id: string;
  subject_id: string;
  title: string;
  description: string;
  sort_order: number;
  video_url: string | null;
  video_platform: string | null;
  video_status: "active" | "broken" | "checking";
  video_checked_at: string | null;
}

export interface Exercise {
  id: string;
  chapter_id: string;
  type: "choice" | "fill_blank" | "short_answer" | "essay" | "recitation";
  question: string;
  options: string[] | null;
  answer: string;
  score: number;
  sort_order: number;
}

export interface VideoHistory {
  id: string;
  chapter_id: string;
  old_url: string;
  new_url: string;
  replaced_at: string;
  reason: string;
}

export interface HomeworkSubmission {
  id: string;
  chapter_id: string;
  image_url: string;
  ocr_text: string | null;
  feedback: string | null;
  score: number | null;
  status: "pending" | "processing" | "completed" | "failed";
  created_at: string;
}

export interface ExerciseSubmission {
  id: string;
  exercise_id: string;
  answer: string;
  is_correct: boolean | null;
  feedback: string | null;
  created_at: string;
}
