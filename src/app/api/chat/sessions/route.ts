import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// GET — list sessions for current user
export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(20)

  return NextResponse.json({ sessions: data ?? [] })
}

// POST — create a session and save messages
export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { sessionId, scenario, messages } = await req.json()

  // Upsert session
  await supabase.from('chat_sessions').upsert({
    id: sessionId,
    user_id: user.id,
    scenario,
    title: scenario ?? 'Session',
    updated_at: new Date().toISOString(),
  })

  // Insert new messages (last 2: user + assistant)
  const toInsert = messages.slice(-2).map((m: { role: string; content: string }) => ({
    session_id: sessionId,
    user_id: user.id,
    role: m.role,
    content: m.content,
  }))

  if (toInsert.length > 0) {
    await supabase.from('chat_messages').insert(toInsert)
  }

  return NextResponse.json({ success: true })
}
