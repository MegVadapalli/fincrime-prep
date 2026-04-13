export interface ResourceProgress {
  id: string
  user_id: string
  topic_id: string
  resource_id: string
  completed: boolean
  completed_at: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface TopicProgress {
  topicId: string
  completed: number
  total: number
  percent: number
}

export interface OverallProgress {
  completed: number
  total: number
  percent: number
}

export interface StudyStreak {
  user_id: string
  current_streak: number
  longest_streak: number
  last_studied_at: string | null
}
