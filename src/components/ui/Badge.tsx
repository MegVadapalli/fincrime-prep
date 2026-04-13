import { cn } from '@/lib/utils'
import type { ResourceType, Priority } from '@/types/lesson'

const typeStyles: Record<ResourceType, string> = {
  article: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  video:   'bg-red-500/15 text-red-400 border-red-500/20',
  doc:     'bg-amber-500/15 text-amber-400 border-amber-500/20',
  book:    'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  podcast: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  tool:    'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
}

const typeLabels: Record<ResourceType, string> = {
  article: 'Article',
  video: 'Video',
  doc: 'Doc',
  book: 'Book',
  podcast: 'Podcast',
  tool: 'Tool',
}

const priorityDot: Record<Priority, string> = {
  essential:   'bg-red-400',
  recommended: 'bg-amber-400',
  optional:    'bg-slate-500',
}

export function ResourceTypeBadge({ type }: { type: ResourceType }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border', typeStyles[type])}>
      {typeLabels[type]}
    </span>
  )
}

export function PriorityDot({ priority }: { priority: Priority }) {
  return (
    <span
      className={cn('inline-block w-1.5 h-1.5 rounded-full flex-shrink-0', priorityDot[priority])}
      title={priority}
    />
  )
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border border-slate-700 bg-slate-800 text-slate-300', className)}>
      {children}
    </span>
  )
}
