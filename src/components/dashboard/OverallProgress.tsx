'use client'

import { useProgress } from '@/hooks/useProgress'
import ProgressRing from '@/components/ui/ProgressRing'

export default function OverallProgress() {
  const { getOverallProgress } = useProgress()
  const { completed, total, percent } = getOverallProgress()

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-slate-400 text-sm font-medium mb-4">Overall Progress</h2>
      <div className="flex items-center gap-6">
        <div className="relative">
          <ProgressRing percent={percent} size={96} strokeWidth={6} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-white text-xl font-bold">{percent}%</p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-3xl font-bold text-white">{completed}<span className="text-slate-500 text-lg font-normal">/{total}</span></p>
          <p className="text-slate-400 text-sm mt-1">resources completed</p>
          {percent === 100 ? (
            <p className="text-emerald-400 text-sm font-medium mt-2">Interview ready! 🎉</p>
          ) : (
            <p className="text-slate-500 text-sm mt-2">{total - completed} remaining</p>
          )}
        </div>
      </div>
    </div>
  )
}
