'use client'

import { useProgress } from '@/hooks/useProgress'
import { ResourceTypeBadge, PriorityDot } from '@/components/ui/Badge'
import { ExternalLink, Clock } from 'lucide-react'
import { formatMinutes } from '@/lib/utils'
import type { Resource } from '@/types/lesson'

export default function ResourceItem({ resource, topicId }: { resource: Resource; topicId: string }) {
  const { isCompleted, toggleComplete } = useProgress()
  const completed = isCompleted(resource.id)

  return (
    <div className={`group flex items-start gap-4 p-4 rounded-xl border transition-all duration-150 ${
      completed
        ? 'bg-emerald-500/5 border-emerald-500/20'
        : 'bg-slate-800/40 border-slate-700/40 hover:border-slate-600/60'
    }`}>
      {/* Checkbox */}
      <button
        onClick={() => toggleComplete(topicId, resource.id)}
        className="mt-0.5 flex-shrink-0"
        aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          completed
            ? 'bg-emerald-500 border-emerald-500'
            : 'border-slate-600 hover:border-violet-400'
        }`}>
          {completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-medium text-sm leading-snug flex items-center gap-1.5 hover:underline transition-colors ${
              completed ? 'text-slate-400 line-through' : 'text-slate-200 hover:text-violet-300'
            }`}
          >
            {resource.title}
            <ExternalLink size={12} className="flex-shrink-0 opacity-50" />
          </a>
        </div>

        <p className="text-slate-500 text-xs leading-relaxed mb-2">{resource.description}</p>

        <div className="flex items-center gap-2 flex-wrap">
          <PriorityDot priority={resource.priority} />
          <span className="text-slate-600 text-xs capitalize">{resource.priority}</span>
          <span className="text-slate-700">·</span>
          <ResourceTypeBadge type={resource.type} />
          <span className="text-slate-700">·</span>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <Clock size={11} />
            <span>{formatMinutes(resource.estimatedMinutes)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
