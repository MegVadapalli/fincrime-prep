import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { topicId, resourceId, completed, notes } = await req.json()

  const completedAt = completed ? new Date().toISOString() : null

  const { data, error } = await supabase
    .from('resource_progress')
    .upsert(
      {
        user_id: user.id,
        topic_id: topicId,
        resource_id: resourceId,
        completed,
        completed_at: completedAt,
        notes: notes ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,resource_id' }
    )
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Update study streak if completing a resource
  if (completed) {
    const today = new Date().toISOString().slice(0, 10)

    const { data: streak } = await supabase
      .from('study_streaks')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (!streak) {
      await supabase.from('study_streaks').insert({
        user_id: user.id,
        current_streak: 1,
        longest_streak: 1,
        last_studied_at: today,
      })
    } else if (streak.last_studied_at !== today) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const wasYesterday = streak.last_studied_at === yesterday.toISOString().slice(0, 10)
      const newStreak = wasYesterday ? streak.current_streak + 1 : 1

      await supabase
        .from('study_streaks')
        .update({
          current_streak: newStreak,
          longest_streak: Math.max(newStreak, streak.longest_streak),
          last_studied_at: today,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id)
    }
  }

  return NextResponse.json({ success: true, row: data })
}
