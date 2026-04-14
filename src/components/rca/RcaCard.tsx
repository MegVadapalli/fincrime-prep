'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { RcaQuestion } from '@/types/rca'
import { ChevronDown, ChevronUp, Bot, Clock, Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'

const difficultyStyle: Record<string, string> = {
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  hard:   'bg-orange-50 text-orange-700 border-orange-200',
  expert: 'bg-red-50 text-red-700 border-red-200',
}

const domainStyle: Record<string, string> = {
  'Transaction Monitoring': 'bg-blue-50 text-blue-700 border-blue-200',
  'KYC/Onboarding':         'bg-violet-50 text-violet-700 border-violet-200',
  'Fraud':                  'bg-rose-50 text-rose-700 border-rose-200',
  'Sanctions/AML':          'bg-orange-50 text-orange-700 border-orange-200',
  'Crypto AML':             'bg-cyan-50 text-cyan-700 border-cyan-200',
}

const STEPS = [
  { num: 1, label: 'Clarify & Context' },
  { num: 2, label: 'Form Hypotheses' },
  { num: 3, label: 'Gather Data' },
  { num: 4, label: 'Root Cause' },
  { num: 5, label: 'Resolution' },
]

export default function RcaCard({ q, index }: { q: RcaQuestion; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const [revealedData, setRevealedData] = useState<Record<number, boolean>>({})
  const [showRootCause, setShowRootCause] = useState(false)
  const [showResolution, setShowResolution] = useState(false)

  const toggleData = (i: number) =>
    setRevealedData((prev) => ({ ...prev, [i]: !prev[i] }))

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 text-sm font-bold flex-shrink-0">
              {index + 1}
            </div>
            <div>
              <h3 className="text-slate-900 font-semibold text-sm leading-snug">{q.title}</h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={cn('text-xs px-2 py-0.5 rounded-md border font-medium', domainStyle[q.domain])}>{q.domain}</span>
                <span className={cn('text-xs px-2 py-0.5 rounded-md border font-medium capitalize', difficultyStyle[q.difficulty])}>{q.difficulty}</span>
                <span className="flex items-center gap-1 text-slate-400 text-xs"><Clock size={11} />{q.timeMinutes} min</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0 mt-1"
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        {/* Scenario prompt — always visible */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-4">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mb-1">Scenario</p>
          <p className="text-slate-700 text-sm leading-relaxed">{q.scenario}</p>
        </div>

        {/* 5-step progress strip */}
        <div className="flex items-center gap-1 mb-4">
          {STEPS.map((s) => (
            <div key={s.num} className="flex-1 text-center">
              <div className="h-1 rounded-full bg-violet-100 mb-1" />
              <p className="text-slate-400 text-[10px] hidden sm:block">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg transition-all"
          >
            {expanded ? <><EyeOff size={12} />Hide guide</> : <><Eye size={12} />Show guide</>}
          </button>
          <Link
            href={`/coach?rca=${q.id}`}
            className="flex items-center gap-1.5 text-xs bg-violet-600 hover:bg-violet-700 text-white font-medium px-3 py-1.5 rounded-lg transition-all"
          >
            <Bot size={12} />
            Practice with AI
          </Link>
        </div>
      </div>

      {/* Expanded guide */}
      {expanded && (
        <div className="border-t border-slate-100 px-5 py-5 space-y-6">

          {/* Context */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Step 1 — Context</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{q.context}</p>
          </div>

          {/* Clarifying questions */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Step 1 — Clarifying Questions to Ask</h4>
            <ul className="space-y-1.5">
              {q.clarifyingQuestions.map((cq, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <span className="text-violet-500 mt-0.5 flex-shrink-0">?</span>
                  {cq}
                </li>
              ))}
            </ul>
          </div>

          {/* Hypotheses */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Step 2 — High-Level Hypotheses</h4>
            <div className="space-y-2">
              {q.hypotheses.map((h, i) => (
                <div key={i} className="bg-slate-50 rounded-xl px-3 py-2.5">
                  <p className="text-slate-800 text-xs font-semibold mb-0.5">{String.fromCharCode(65 + i)}. {h.label}</p>
                  <p className="text-slate-500 text-xs">{h.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Data reveals */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1">Step 3 — Data Gathering</h4>
            <p className="text-slate-400 text-xs mb-3">Ask these questions to the &ldquo;data analyst interviewer&rdquo;. Click to reveal what they tell you.</p>
            <div className="space-y-2">
              {q.dataReveals.map((d, i) => (
                <div key={i} className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => toggleData(i)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-xs text-slate-700 font-medium">🔍 {d.question}</span>
                    <span className="text-slate-400 text-xs flex-shrink-0">{revealedData[i] ? 'hide' : 'reveal'}</span>
                  </button>
                  {revealedData[i] && (
                    <div className="px-3 pb-3 pt-1 bg-slate-50 border-t border-slate-100 space-y-2">
                      <p className="text-emerald-700 text-xs leading-relaxed italic">&ldquo;{d.answer}&rdquo;</p>
                      <p className="text-blue-700 text-xs leading-relaxed"><span className="font-semibold">What this tells you: </span>{d.insight}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Root cause — reveal only */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Step 5 — Root Cause</h4>
            {!showRootCause ? (
              <button
                onClick={() => setShowRootCause(true)}
                className="w-full text-xs text-slate-500 border border-dashed border-slate-300 rounded-xl py-3 hover:border-violet-300 hover:text-violet-600 transition-all"
              >
                Reveal root cause (try to identify it first)
              </button>
            ) : (
              <p className="text-slate-700 text-xs leading-relaxed bg-amber-50 border border-amber-200 rounded-xl px-3 py-3">{q.rootCause}</p>
            )}
          </div>

          {/* Resolution + synthesis — reveal only */}
          <div>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Step 6 — Resolution & Good Synthesis</h4>
            {!showResolution ? (
              <button
                onClick={() => setShowResolution(true)}
                className="w-full text-xs text-slate-500 border border-dashed border-slate-300 rounded-xl py-3 hover:border-violet-300 hover:text-violet-600 transition-all"
              >
                Reveal resolution & what great synthesis looks like
              </button>
            ) : (
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3">
                  <p className="text-slate-400 text-xs font-semibold mb-1">Resolution</p>
                  <p className="text-slate-700 text-xs leading-relaxed">{q.resolution}</p>
                </div>
                <div className="bg-violet-50 border border-violet-200 rounded-xl px-3 py-3">
                  <p className="text-violet-500 text-xs font-semibold mb-1">What great synthesis sounds like</p>
                  <p className="text-violet-800 text-xs leading-relaxed">{q.goodSynthesis}</p>
                </div>
              </div>
            )}
          </div>

          <Link
            href={`/coach?rca=${q.id}`}
            className="flex items-center justify-center gap-2 w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-3 rounded-xl transition-all"
          >
            <Bot size={16} />
            Practice this RCA with AI Coach
          </Link>
        </div>
      )}
    </div>
  )
}
