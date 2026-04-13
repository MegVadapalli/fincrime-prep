'use client'

import { SCENARIO_OPTIONS } from '@/types/chat'
import type { Scenario } from '@/types/chat'
import { cn } from '@/lib/utils'

interface Props {
  value: Scenario
  onChange: (s: Scenario) => void
}

export default function ScenarioSelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {SCENARIO_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
            value === opt.value
              ? 'bg-violet-600/20 border-violet-500/40 text-violet-300'
              : 'border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600'
          )}
          title={opt.description}
        >
          <span>{opt.icon}</span>
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  )
}
