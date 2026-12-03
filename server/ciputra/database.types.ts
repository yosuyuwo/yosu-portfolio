type Table<Row, Required extends keyof Row = never> = {
  Row: Row
  Insert: Pick<Row, Required> & Partial<Omit<Row, Required>>
  Update: Partial<Row>
  Relationships: []
}

export type StateRow = {
  id: number
  phase: "slides" | "hackathon" | "pitching" | "reveal"
  screen: string | null
  slide_index: number
  slide_step: number
  max_slide_reached: number
  submissions_open: boolean
  hackathon_visible: boolean
  pitching_team_id: string | null
  is_revealed: boolean
  hackathon_ends_at: string | null
  timer_label: string | null
  timer_seconds: number | null
  timer_id: string | null
  timer_subtitle: string | null
  timer_tone: string | null
  best_prompt: string | null
  session_code: string | null
  joining_open: boolean
  updated_at: string
}

export type SessionRow = {
  code: string
  slide_index: number
  slide_step: number
  max_slide_reached: number
  screen: string
  created_at: string
  updated_at: string
}

export type TeamRow = {
  id: string
  name: string
  mascot: string | null
  created_at: string
}

export type StudentRow = {
  id: string
  team_id: string | null
  name: string
  color: string
  token_hash: string
  session_code: string | null
  created_at: string
}

export type PollRow = {
  session_code: string
  slide_id: string
  is_open: boolean
  show_results: boolean
  opened_at: string | null
}

export type QuizAnswerRow = {
  session_code: string
  slide_id: string
  question_id: string
  team_id: string
  student_id: string
  choice: string
  points: number
  answered_at: string
}

export type PollVoteRow = {
  slide_id: string
  student_id: string
  choice: string
  updated_at: string
}

export type FolderRow = {
  id: string
  team_id: string
  name: string
  created_at: string
}

export type FileRow = {
  id: string
  team_id: string
  folder_id: string | null
  kind: "upload" | "note"
  name: string
  storage_path: string | null
  mime: string | null
  size: number | null
  is_ready: boolean
  body: string
  version: number
  created_by: string | null
  updated_by: string | null
  created_at: string
  updated_at: string
}

export type SubmissionRow = {
  team_id: string
  company_name: string
  problem: string
  target_country: string
  pricing: string
  pitch_script: string
  share_links: string[]
  pitch_file_id: string | null
  logo_file_id: string | null
  poster_file_id: string | null
  slides_file_id: string | null
  screenshot_file_ids: string[]
  best_prompt: string
  differentiator: string
  facts: string
  feel: string
  updated_by: string | null
  updated_at: string
}

export type PitchVoteRow = {
  team_id: string
  student_id: string
  idea: number
  moodboard: number
  pitch: number
  updated_at: string
}

export type JudgeScoreRow = {
  team_id: string
  judge_id: string
  judge_name: string
  idea: number
  moodboard: number
  pitch: number
  efficiency: number | null
  insight: number | null
  accuracy: number | null
  updated_at: string
}

export type TimerRow = {
  id: string
  label: string
  subtitle: string | null
  minutes: number
  tone: string
  created_at: string
}

export type NoteRow = {
  key: string
  body: string
  updated_at: string
}

export type QuickNoteRow = {
  id: string
  body: string
  created_at: string
  updated_at: string
}

export type StudentPageRow = {
  id: string
  student_id: string | null
  name: string
  company_name: string | null
  slug: string | null
  html: string | null
  show_on_blog: boolean
  fun_rating: number | null
  enjoyment: string
  dragged: string
  missing: string
  created_at: string
  updated_at: string
}

export type CiputraDatabase = {
  uc: {
    Tables: {
      ciputra_state: Table<StateRow>
      ciputra_sessions: Table<SessionRow, "code">
      ciputra_timers: Table<TimerRow, "label" | "minutes">
      ciputra_notes: Table<NoteRow, "key" | "body">
      ciputra_quick_notes: Table<QuickNoteRow, "body">
      ciputra_teams: Table<TeamRow, "name">
      ciputra_students: Table<StudentRow, "name" | "color" | "token_hash">
      ciputra_polls: Table<PollRow, "slide_id">
      ciputra_poll_votes: Table<
        PollVoteRow,
        "slide_id" | "student_id" | "choice"
      >
      ciputra_quiz_answers: Table<
        QuizAnswerRow,
        "slide_id" | "team_id" | "student_id" | "choice" | "points"
      >
      ciputra_folders: Table<FolderRow, "team_id" | "name">
      ciputra_files: Table<FileRow, "team_id" | "kind" | "name">
      ciputra_submissions: Table<
        SubmissionRow,
        "team_id" | "company_name" | "problem" | "target_country" | "pricing"
      >
      ciputra_student_pages: Table<StudentPageRow, "name">
      ciputra_pitch_votes: Table<
        PitchVoteRow,
        "team_id" | "student_id" | "idea" | "moodboard" | "pitch"
      >
      ciputra_judge_scores: Table<
        JudgeScoreRow,
        "team_id" | "judge_id" | "judge_name" | "idea" | "moodboard" | "pitch"
      >
    }
    Views: Record<string, never>
    Functions: {
      ciputra_hit_rate_limit: {
        Args: { p_key: string; p_max: number; p_window_seconds: number }
        Returns: boolean
      }
      ciputra_purge: { Args: Record<string, never>; Returns: undefined }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
