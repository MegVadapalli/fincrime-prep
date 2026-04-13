import OverallProgress from '@/components/dashboard/OverallProgress'
import TopicProgressList from '@/components/dashboard/TopicProgressList'
import RecentActivity from '@/components/dashboard/RecentActivity'
import StudyStreak from '@/components/dashboard/StudyStreak'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Bot, BookOpen } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const name = user?.user_metadata?.full_name?.split(' ')[0] ?? 'there'

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Hey {name} 👋</h1>
        <p className="text-slate-400 mt-1 text-sm">
          Your Revolut FinCrime Senior PO interview prep dashboard.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Link href="/lesson-plan" className="flex items-center gap-3 bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/20 rounded-xl px-4 py-3 transition-all group">
          <BookOpen size={18} className="text-violet-400" />
          <div>
            <p className="text-violet-300 text-sm font-semibold">Continue Studying</p>
            <p className="text-slate-500 text-xs">Pick up where you left off</p>
          </div>
        </Link>
        <Link href="/coach" className="flex items-center gap-3 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 rounded-xl px-4 py-3 transition-all group">
          <Bot size={18} className="text-slate-400 group-hover:text-violet-400 transition-colors" />
          <div>
            <p className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Practice Interview</p>
            <p className="text-slate-500 text-xs">AI coaching session</p>
          </div>
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <OverallProgress />
        <StudyStreak />
        <RecentActivity />
      </div>

      {/* Topic breakdown */}
      <TopicProgressList />
    </div>
  )
}
