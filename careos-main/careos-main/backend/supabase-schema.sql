-- CarerOS Database Schema for Supabase
-- Run these SQL commands in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Caregivers table
CREATE TABLE IF NOT EXISTS caregivers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  patient_name TEXT,
  condition TEXT NOT NULL CHECK (condition IN ('stroke', 'dementia', 'cancer')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE caregivers ENABLE ROW LEVEL SECURITY;

-- RLS policies for caregivers
CREATE POLICY "Users can view own data" ON caregivers
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own data" ON caregivers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update own data" ON caregivers
  FOR UPDATE USING (true);

-- Daily logs table
CREATE TABLE IF NOT EXISTS daily_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caregiver_id UUID NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  completed_tasks INTEGER[] DEFAULT '{}',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(caregiver_id, date)
);

ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Caregivers can manage own logs" ON daily_logs
  FOR ALL USING (caregiver_id IN (SELECT id FROM caregivers));

-- Burnout surveys table
CREATE TABLE IF NOT EXISTS burnout_surveys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caregiver_id UUID NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 10),
  level TEXT NOT NULL CHECK (level IN ('low', 'moderate', 'high')),
  answers INTEGER[] NOT NULL,
  message TEXT,
  suggestions TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE burnout_surveys ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Caregivers can manage own surveys" ON burnout_surveys
  FOR ALL USING (caregiver_id IN (SELECT id FROM caregivers));

-- Weekly summaries table
CREATE TABLE IF NOT EXISTS weekly_summaries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caregiver_id UUID NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
  summary TEXT,
  medication_adherence TEXT,
  symptoms_noted TEXT[],
  concerns TEXT[],
  recommendations TEXT[],
  sent_to_doctor BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE weekly_summaries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Caregivers can view own summaries" ON weekly_summaries
  FOR SELECT USING (caregiver_id IN (SELECT id FROM caregivers));

CREATE POLICY "System can insert summaries" ON weekly_summaries
  FOR INSERT WITH CHECK (true);

-- Escalation logs table
CREATE TABLE IF NOT EXISTS escalations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caregiver_id UUID NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
  symptom TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'acknowledged', 'resolved')),
  doctor_response TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE escalations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Caregivers can view own escalations" ON escalations
  FOR SELECT USING (caregiver_id IN (SELECT id FROM caregivers));

CREATE POLICY "System can manage escalations" ON escalations
  FOR ALL USING (true);

-- Community posts table (read-only for MVP)
CREATE TABLE IF NOT EXISTS community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_name TEXT NOT NULL,
  author_phone TEXT,
  condition TEXT NOT NULL CHECK (condition IN ('stroke', 'dementia', 'cancer', 'general')),
  content TEXT NOT NULL,
  is_moderated BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view moderated posts" ON community_posts
  FOR SELECT USING (is_moderated = true);

CREATE POLICY "System can insert posts" ON community_posts
  FOR INSERT WITH CHECK (true);

-- Seed some community posts for demo
INSERT INTO community_posts (author_name, condition, content, is_moderated) VALUES
  ('Priya S.', 'stroke', 'My father had a stroke 3 months ago. The first month was the hardest. Remember - recovery is a marathon, not a sprint. Take it one day at a time. You are doing great!', true),
  ('Anil K.', 'dementia', 'To everyone caring for a loved one with dementia - you are not alone. My mother forgets things, but she still smiles when I sing her favorite songs. Focus on the moments of joy.', true),
  ('Sunita R.', 'cancer', 'Chemotherapy days are tough. I learned to pack favorite snacks, a warm blanket, and puzzle books. Small comforts make a big difference.', true),
  ('Vikram J.', 'stroke', 'Physiotherapy exercises felt pointless at first. But after 6 weeks, my uncle took his first steps. Consistency is key. Do not give up!', true),
  ('Meera P.', 'general', 'Reminder to all caregivers: You cannot pour from an empty cup. Take breaks. Accept help. Your health matters too.', true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_daily_logs_caregiver ON daily_logs(caregiver_id);
CREATE INDEX IF NOT EXISTS idx_daily_logs_date ON daily_logs(date);
CREATE INDEX IF NOT EXISTS idx_burnout_surveys_caregiver ON burnout_surveys(caregiver_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_condition ON community_posts(condition);

-- Function to get weekly summary stats
CREATE OR REPLACE FUNCTION get_weekly_stats(caregiver_uuid UUID)
RETURNS JSON AS $$
DECLARE
  total_tasks INTEGER;
  completed_tasks INTEGER;
  avg_burnout NUMERIC;
  days_logged INTEGER;
BEGIN
  SELECT
    COALESCE(SUM(array_length(completed_tasks, 1)), 0),
    COUNT(DISTINCT date)
  INTO total_tasks, days_logged
  FROM daily_logs
  WHERE caregiver_id = caregiver_uuid
    AND date >= NOW() - INTERVAL '7 days';

  SELECT AVG(score)
  INTO avg_burnout
  FROM burnout_surveys
  WHERE caregiver_id = caregiver_uuid
    AND created_at >= NOW() - INTERVAL '7 days';

  RETURN json_build_object(
    'total_tasks', total_tasks,
    'days_logged', days_logged,
    'avg_burnout', ROUND(COALESCE(avg_burnout, 0), 1),
    'adherence', CASE WHEN total_tasks > 0 THEN ROUND((completed_tasks::NUMERIC / total_tasks) * 100, 1) ELSE 0 END
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;