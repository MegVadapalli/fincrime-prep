'use client'

import { useProgress } from '@/hooks/useProgress'
import { TOPICS } from '@/lib/lesson-data'
import { CheckCircle } from 'lucide-react'

export default function RecentActivity() {
  const { getRecentlyCompleted } = useProgress()
  const recent = getRecentlyCompleted(5)

  if (recent.length === 0) {
    return (
      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-slate-400 text-sm font-medium mb-4">Recent Activity</h2>
        <p className="text-slate-600 text-sm">No resources completed yet. Start with AML Fundamentals!</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-slate-400 text-sm font-medium mb-4">Recent Activity</h2>
      <div className="space-y-3">
        {recent.map((row) => {
          const topic = TOPICS.find((t) => t.id === row.topic_id)
          const resource = topic?.resources.find((r) => r.id === row.resource_id)
          if (!resource) return null
          return (
            <div key={row.resource_id} className="flex items-start gap-2.5">
              <CheckCircle size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-slate-300 text-xs font-medium leading-snug truncate">{resource.title}</p>
                <p className="text-slate-600 text-xs">{topic?.title}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
