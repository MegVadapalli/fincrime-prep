'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { LogOut } from 'lucide-react'

export default function TopBar({ user }: { user: User }) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const initials = user.email?.slice(0, 2).toUpperCase() ?? '??'
  const displayName = user.user_metadata?.full_name ?? user.email ?? 'User'

  return (
    <header className="h-16 flex-shrink-0 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900">
      <div />
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          {user.user_metadata?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.user_metadata.avatar_url}
              alt={displayName}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold">
              {initials}
            </div>
          )}
          <span className="text-slate-300 text-sm font-medium hidden sm:block">{displayName}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors text-sm px-2 py-1.5 rounded-lg hover:bg-slate-800"
          title="Sign out"
        >
          <LogOut size={15} />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      </div>
    </header>
  )
}
