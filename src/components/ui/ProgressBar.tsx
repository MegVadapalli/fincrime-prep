import { cn } from '@/lib/utils'

interface ProgressBarProps {
  percent: number
  className?: string
  showLabel?: boolean
}

export default function ProgressBar({ percent, className, showLabel = false }: ProgressBarProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percent}%`,
            background: percent === 100 ? '#22c55e' : '#7c3aed',
          }}
        />
      </div>
      {showLabel && (
        <span className="text-slate-400 text-xs w-8 text-right">{percent}%</span>
      )}
    </div>
  )
}
