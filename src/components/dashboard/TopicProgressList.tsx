'use client'

import Link from 'next/link'
import { useProgress } from '@/hooks/useProgress'
import ProgressBar from '@/components/ui/ProgressBar'
import { TOPICS } from '@/lib/lesson-data'

export default function TopicProgressList() {
  const { getTopicProgress } = useProgress()

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-slate-400 text-sm font-medium mb-4">Topics</h2>
      <div className="space-y-3">
        {TOPICS.map((topic) => {
          const progress = getTopicProgress(topic.id)
          return (
            <Link key={topic.id} href={`/lesson-plan/${topic.id}`} className="block group">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-sm">{topic.icon}</span>
                <span className="text-slate-300 text-xs font-medium flex-1 group-hover:text-violet-300 transition-colors truncate">
                  {topic.title}
                </span>
                <span className="text-slate-500 text-xs flex-shrink-0">
                  {progress.completed}/{progress.total}
                </span>
              </div>
              <div className="pl-6">
                <ProgressBar percent={progress.percent} />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
