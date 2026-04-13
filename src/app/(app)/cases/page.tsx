import { PRACTICE_CASES } from '@/lib/cases-data'
import CaseCard from '@/components/cases/CaseCard'

export default function CasesPage() {
  const totalHints = PRACTICE_CASES.reduce((sum, c) => sum + c.dataHints.length, 0)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🧩</span>
          <h1 className="text-2xl font-bold text-white">Problem Solving Cases</h1>
        </div>
        <p className="text-slate-400 text-sm mt-1">
          5 FinCrime cases designed to match Revolut&apos;s Problem Solving interview format.
          Study the case, reveal data hints when you ask the right questions, then practice live with the AI coach.
        </p>
        <div className="flex items-center gap-4 mt-4">
          {[
            { label: 'Cases', value: PRACTICE_CASES.length },
            { label: 'Data hints', value: totalHints },
            { label: 'Format', value: '45 min' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2 text-center">
              <p className="text-white font-bold text-lg">{stat.value}</p>
              <p className="text-slate-500 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interview format reminder */}
      <div className="bg-violet-600/10 border border-violet-500/20 rounded-xl p-4 mb-6">
        <p className="text-violet-300 text-xs font-semibold mb-2">Revolut PS Interview Structure (45 min)</p>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { phase: 'Intro', time: '5 min', desc: 'Context setting' },
            { phase: 'Problem Breakdown', time: '15 min', desc: 'Clarify + root causes' },
            { phase: 'Solutions', time: '10–15 min', desc: 'Options + trade-offs' },
            { phase: 'Synthesis', time: '30 sec', desc: 'Crisp recommendation' },
          ].map((p) => (
            <div key={p.phase} className="bg-slate-900/40 rounded-lg px-2 py-2">
              <p className="text-white text-xs font-semibold">{p.phase}</p>
              <p className="text-violet-400 text-xs">{p.time}</p>
              <p className="text-slate-500 text-xs mt-0.5">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cases */}
      <div className="space-y-4">
        {PRACTICE_CASES.map((c, i) => (
          <CaseCard key={c.id} c={c} index={i} />
        ))}
      </div>
    </div>
  )
}
