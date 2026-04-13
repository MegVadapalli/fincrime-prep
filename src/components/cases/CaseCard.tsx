'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { PracticeCase } from '@/types/cases'
import { ChevronDown, ChevronUp, Bot, Clock, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const difficultyStyle: Record<string, string> = {
  medium: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  hard:   'bg-orange-500/15 text-orange-400 border-orange-500/25',
  expert: 'bg-red-500/15 text-red-400 border-red-500/25',
}

const domainStyle: Record<string, string> = {
  'APP Fraud':      'bg-rose-500/15 text-rose-400 border-rose-500/20',
  'KYC/PEP':        'bg-violet-500/15 text-violet-400 border-violet-500/20',
  'Crypto AML':     'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
  'Mule Detection': 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  'Vendor Risk':    'bg-slate-500/15 text-slate-400 border-slate-500/20',
}

export default function CaseCard({ c, index }: { c: PracticeCase; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const [hintsVisible, setHintsVisible] = useState<Record<number, boolean>>({})

  const toggleHint = (i: number) => {
    setHintsVisible((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 text-sm font-bold flex-shrink-0">
              {index + 1}
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm leading-snug">{c.title}</h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={cn('text-xs px-2 py-0.5 rounded-md border font-medium', domainStyle[c.domain])}>{c.domain}</span>
                <span className={cn('text-xs px-2 py-0.5 rounded-md border font-medium capitalize', difficultyStyle[c.difficulty])}>{c.difficulty}</span>
                <span className="flex items-center gap-1 text-slate-500 text-xs"><Clock size={11} />{c.duration}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0 mt-1"
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed">{c.overview}</p>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 border border-slate-700 hover:border-slate-600 px-3 py-1.5 rounded-lg transition-all"
          >
            <BookOpen size={12} />
            {expanded ? 'Hide details' : 'Study case'}
          </button>
          <Link
            href={`/coach?case=${c.id}`}
            className="flex items-center gap-1.5 text-xs bg-violet-600 hover:bg-violet-500 text-white font-medium px-3 py-1.5 rounded-lg transition-all"
          >
            <Bot size={12} />
            Practice with AI
          </Link>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-slate-700/50 px-5 py-5 space-y-6">

          {/* Problem statement */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Problem Statement</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{c.problemStatement}</p>
          </div>

          {/* Key numbers */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Key Numbers</h4>
            <ul className="space-y-1.5">
              {c.keyNumbers.map((n, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                  <span className="text-violet-500 mt-0.5 flex-shrink-0">▸</span>
                  {n}
                </li>
              ))}
            </ul>
          </div>

          {/* Root causes */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Root Causes (spoiler)</h4>
            <ul className="space-y-2">
              {c.rootCauses.map((rc, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-400 bg-slate-900/40 rounded-lg px-3 py-2">
                  <span className="text-amber-500 mt-0.5 flex-shrink-0 font-bold">{i + 1}.</span>
                  {rc}
                </li>
              ))}
            </ul>
          </div>

          {/* Data hints */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Data Hints — Ask These Questions</h4>
            <p className="text-slate-600 text-xs mb-3">Click to reveal what the interviewer will tell you when you ask the right question.</p>
            <div className="space-y-2">
              {c.dataHints.map((hint, i) => (
                <div key={i} className="rounded-xl border border-slate-700/50 overflow-hidden">
                  <button
                    onClick={() => toggleHint(i)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-700/30 transition-colors"
                  >
                    <span className="text-xs text-slate-300 font-medium">💬 {hint.trigger}</span>
                    <span className="text-slate-600 text-xs flex-shrink-0">{hintsVisible[i] ? 'hide' : 'reveal'}</span>
                  </button>
                  {hintsVisible[i] && (
                    <div className="px-3 pb-3 pt-1 bg-slate-900/40 border-t border-slate-700/30">
                      <p className="text-emerald-400 text-xs leading-relaxed italic">&ldquo;{hint.data}&rdquo;</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Solution Options</h4>
            <div className="space-y-2">
              {c.solutions.map((s, i) => (
                <div key={i} className="bg-slate-900/40 rounded-xl px-3 py-3">
                  <p className="text-slate-200 text-xs font-semibold mb-1">Option {String.fromCharCode(65 + i)}: {s.label}</p>
                  <p className="text-slate-400 text-xs mb-1.5">{s.description}</p>
                  <p className="text-amber-500/80 text-xs"><span className="font-medium">Trade-off: </span>{s.tradeoff}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Good synthesis */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">What Good Synthesis Looks Like</h4>
            <p className="text-slate-400 text-xs leading-relaxed bg-violet-600/10 border border-violet-500/20 rounded-xl px-3 py-3">{c.goodSynthesis}</p>
          </div>

          {/* Regulatory context */}
          <div>
            <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-2">Regulatory Context</h4>
            <ul className="space-y-1">
              {c.regulatoryContext.map((r, i) => (
                <li key={i} className="text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="text-slate-600">⚖️</span>{r}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={`/coach?case=${c.id}`}
            className="flex items-center justify-center gap-2 w-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold py-3 rounded-xl transition-all"
          >
            <Bot size={16} />
            Practice this case with AI Coach
          </Link>
        </div>
      )}
    </div>
  )
}
