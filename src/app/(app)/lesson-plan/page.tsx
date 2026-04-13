import { TOPICS } from '@/lib/lesson-data'
import TopicCard from '@/components/lesson-plan/TopicCard'

export default function LessonPlanPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Lesson Plan</h1>
        <p className="text-slate-400 mt-1 text-sm">
          9 topics to master before your Revolut FinCrime Senior PO interview.
          Work through them in order, or jump to your weakest area.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOPICS.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  )
}
