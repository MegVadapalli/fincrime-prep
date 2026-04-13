'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { StudyStreak as StudyStreakType } from '@/types/progress'
import { Flame } from 'lucide-react'

export default function StudyStreak() {
  const [streak, setStreak] = useState<StudyStreakType | null>(null)

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('study_streaks')
        .select('*')
        .single()
      setStreak(data)
    }
    load()
  }, [])

  const current = streak?.current_streak ?? 0
  const longest = streak?.longest_streak ?? 0

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-slate-400 text-sm font-medium mb-4">Study Streak</h2>
      <div className="flex items-center gap-6">
        <div className="text-center">
          <div className="flex items-center gap-1.5 justify-center">
            <Flame size={20} className={current > 0 ? 'text-orange-400' : 'text-slate-600'} />
            <p className="text-3xl font-bold text-white">{current}</p>
          </div>
          <p className="text-slate-500 text-xs mt-1">day streak</p>
        </div>
        <div className="h-10 w-px bg-slate-700" />
        <div className="text-center">
          <p className="text-2xl font-bold text-slate-300">{longest}</p>
          <p className="text-slate-500 text-xs mt-1">longest streak</p>
        </div>
      </div>
      {current === 0 && (
        <p className="text-slate-600 text-xs mt-3">Complete a resource today to start your streak!</p>
      )}
    </div>
  )
}
