import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTopicById, TOPICS } from '@/lib/lesson-data'
import ResourceItem from '@/components/lesson-plan/ResourceItem'
import { ChevronLeft, Clock, BookOpen } from 'lucide-react'

export async function generateStaticParams() {
  return TOPICS.map((t) => ({ topicId: t.id }))
}

export default async function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params
  const topic = getTopicById(topicId)
  if (!topic) notFound()

  const essentialCount = topic.resources.filter((r) => r.priority === 'essential').length

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Back */}
      <Link
        href="/lesson-plan"
        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-sm mb-6 transition-colors"
      >
        <ChevronLeft size={16} />
        All Topics
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl">
            {topic.icon}
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{topic.title}</h1>
            <div className="flex items-center gap-3 mt-0.5 text-slate-500 text-xs">
              <span className="flex items-center gap-1"><Clock size={11} />{topic.estimatedHours}h estimated</span>
              <span className="flex items-center gap-1"><BookOpen size={11} />{topic.resources.length} resources</span>
              <span>{essentialCount} essential</span>
            </div>
          </div>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{topic.description}</p>
      </div>

      {/* Resources — essential first */}
      <div className="space-y-3">
        {['essential', 'recommended', 'optional'].map((priority) => {
          const filtered = topic.resources.filter((r) => r.priority === priority)
          if (filtered.length === 0) return null
          return (
            <div key={priority}>
              <h2 className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-2 px-1 capitalize">
                {priority}
              </h2>
              <div className="space-y-2">
                {filtered.map((resource) => (
                  <ResourceItem key={resource.id} resource={resource} topicId={topic.id} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
