-- 学习复习系统 Supabase 数据库结构
-- 在 Supabase SQL Editor 中执行此文件

-- 科目表
CREATE TABLE subjects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT DEFAULT '📚',
  grade_level TEXT NOT NULL CHECK (grade_level IN ('junior', 'senior')),
  grade TEXT NOT NULL,
  semester INTEGER DEFAULT 1,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 章节表
CREATE TABLE chapters (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  video_url TEXT,
  video_platform TEXT,
  video_status TEXT DEFAULT 'checking' CHECK (video_status IN ('active', 'broken', 'checking')),
  video_checked_at TIMESTAMPTZ,
  video_query TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 练习题表
CREATE TABLE exercises (
  id BIGSERIAL PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('choice', 'fill_blank', 'short_answer', 'essay', 'recitation')),
  question TEXT NOT NULL,
  options JSONB,
  answer TEXT NOT NULL,
  score INTEGER DEFAULT 5,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 视频历史备份表
CREATE TABLE video_history (
  id BIGSERIAL PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  old_url TEXT NOT NULL,
  new_url TEXT NOT NULL,
  replaced_at TIMESTAMPTZ DEFAULT NOW(),
  reason TEXT
);

-- 拍照作业提交表
CREATE TABLE homework_submissions (
  id BIGSERIAL PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  ocr_text TEXT,
  feedback TEXT,
  score INTEGER,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 练习题作答表
CREATE TABLE exercise_submissions (
  id BIGSERIAL PRIMARY KEY,
  exercise_id BIGINT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  answer TEXT NOT NULL,
  is_correct BOOLEAN,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 错误日志表
CREATE TABLE error_logs (
  id BIGSERIAL PRIMARY KEY,
  source TEXT NOT NULL,
  level TEXT DEFAULT 'error' CHECK (level IN ('info', 'warning', 'error')),
  message TEXT NOT NULL,
  chapter_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 视频搜索历史表（记录从平台搜索过的视频）
CREATE TABLE video_sources (
  id BIGSERIAL PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  title TEXT,
  is_selected BOOLEAN DEFAULT false,
  found_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_chapters_subject ON chapters(subject_id);
CREATE INDEX idx_exercises_chapter ON exercises(chapter_id);
CREATE INDEX idx_homework_chapter ON homework_submissions(chapter_id);
CREATE INDEX idx_video_history_chapter ON video_history(chapter_id);
CREATE INDEX idx_error_logs_created ON error_logs(created_at DESC);

-- 启用 RLS
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE homework_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE error_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_sources ENABLE ROW LEVEL SECURITY;

-- 允许所有操作（家庭内部使用）
CREATE POLICY "Allow all" ON subjects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON chapters FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON exercises FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON video_history FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON homework_submissions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON exercise_submissions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON error_logs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON video_sources FOR ALL USING (true) WITH CHECK (true);
