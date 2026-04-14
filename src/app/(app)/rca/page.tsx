import { RCA_QUESTIONS } from '@/lib/rca-data'
import RcaCard from '@/components/rca/RcaCard'

export default function RcaPage() {
  const totalDataPoints = RCA_QUESTIONS.reduce((sum, q) => sum + q.dataReveals.length, 0)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🔎</span>
          <h1 className="text-2xl font-bold text-slate-900">RCA Interview Questions</h1>
        </div>
        <p className="text-slate-500 text-sm mt-1">
          6 FinCrime root cause analysis scenarios following the Exponent 6-step framework. Ask clarifying questions, form hypotheses, reveal data — then identify the root cause.
        </p>
        <div className="flex items-center gap-3 mt-4">
          {[
            { label: 'Scenarios', value: RCA_QUESTIONS.length },
            { label: 'Data reveals', value: totalDataPoints },
            { label: 'Format', value: '25 min' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-center shadow-sm">
              <p className="text-slate-900 font-bold text-lg">{stat.value}</p>
              <p className="text-slate-400 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Framework reminder */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <p className="text-blue-700 text-xs font-semibold mb-2">Exponent RCA Framework (25 min)</p>
        <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
          {[
            { step: '1', label: 'Clarify', desc: 'Scope the problem' },
            { step: '2', label: 'Hypotheses', desc: 'Broad possibilities' },
            { step: '3', label: 'Gather data', desc: 'Ask for specific data' },
            { step: '4', label: 'Refine', desc: 'Eliminate + focus' },
            { step: '5', label: 'Root cause', desc: 'Name it precisely' },
            { step: '6', label: 'Evaluate', desc: 'Fix + next steps' },
          ].map((p) => (
            <div key={p.step} className="bg-white rounded-lg px-2 py-2 border border-blue-100">
              <p className="text-blue-600 text-xs font-bold">{p.step}</p>
              <p className="text-slate-800 text-xs font-semibold leading-tight">{p.label}</p>
              <p className="text-slate-400 text-xs mt-0.5 leading-tight">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key reminder */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6">
        <p className="text-amber-800 text-xs leading-relaxed">
          <span className="font-semibold">Role-play format: </span>
          Your interviewer plays a data analyst. They won&apos;t answer broad questions directly — you must ask for <strong>specific data you&apos;d reasonably have access to</strong>. The more precise your question, the more useful the answer.
        </p>
      </div>

      <div className="space-y-4">
        {RCA_QUESTIONS.map((q, i) => (
          <RcaCard key={q.id} q={q} index={i} />
        ))}
      </div>
    </div>
  )
}
