'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, BookOpen, Bot, FlaskConical, SearchCode } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/lesson-plan', label: 'Lesson Plan', icon: BookOpen },
  { href: '/cases', label: 'PS Cases', icon: FlaskConical },
  { href: '/rca', label: 'RCA Questions', icon: SearchCode },
  { href: '/coach', label: 'AI Coach', icon: Bot },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-sm shadow-sm">
            🏦
          </div>
          <div>
            <p className="text-slate-900 font-semibold text-sm leading-none">FinCrime Prep</p>
            <p className="text-slate-400 text-xs mt-0.5">Revolut SPO</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                active
                  ? 'bg-violet-50 text-violet-700 border border-violet-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              )}
            >
              <Icon size={16} strokeWidth={active ? 2.5 : 1.8} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Target role */}
      <div className="px-4 py-4 border-t border-slate-200">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1.5">Target Role</p>
          <p className="text-slate-800 text-xs font-semibold leading-snug">Revolut FinCrime</p>
          <p className="text-slate-500 text-xs">Senior Product Owner</p>
        </div>
      </div>
    </aside>
  )
}
