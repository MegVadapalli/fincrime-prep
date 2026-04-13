'use client'

import Link from 'next/link'
import ProgressRing from '@/components/ui/ProgressRing'
import { useProgress } from '@/hooks/useProgress'
import type { Topic } from '@/types/lesson'
import { Clock } from 'lucide-react'

export default function TopicCard({ topic }: { topic: Topic }) {
  const { getTopicProgress } = useProgress()
  const progress = getTopicProgress(topic.id)

  return (
    <Link href={`/lesson-plan/${topic.id}`}>
      <div className="group bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 hover:border-violet-500/40 hover:bg-slate-800 transition-all duration-200 cursor-pointer h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-xl flex-shrink-0">
              {topic.icon}
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-violet-300 transition-colors">
                {topic.title}
              </h3>
              <div className="flex items-center gap-1 mt-0.5 text-slate-500 text-xs">
                <Clock size={11} />
                <span>{topic.estimatedHours}h estimated</span>
              </div>
            </div>
          </div>

          {/* Progress ring */}
          <div className="relative flex-shrink-0">
            <ProgressRing percent={progress.percent} size={44} strokeWidth={3.5} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{progress.percent}%</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-xs leading-relaxed flex-1 line-clamp-2">
          {topic.description}
        </p>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-slate-500 text-xs">{progress.completed}/{progress.total} resources</span>
          {progress.percent === 100 ? (
            <span className="text-emerald-400 text-xs font-medium">Complete ✓</span>
          ) : progress.percent > 0 ? (
            <span className="text-violet-400 text-xs font-medium">In progress</span>
          ) : (
            <span className="text-slate-600 text-xs">Not started</span>
          )}
        </div>
      </div>
    </Link>
  )
}
