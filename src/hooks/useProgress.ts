'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { TOPICS } from '@/lib/lesson-data'
import type { ResourceProgress, TopicProgress, OverallProgress } from '@/types/progress'

export function useProgress() {
  const [progressMap, setProgressMap] = useState<Record<string, ResourceProgress>>({})
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('resource_progress')
        .select('*')
      if (data) {
        const map: Record<string, ResourceProgress> = {}
        data.forEach((row: ResourceProgress) => {
          map[row.resource_id] = row
        })
        setProgressMap(map)
      }
      setLoading(false)
    }
    load()
  }, [supabase])

  const isCompleted = useCallback(
    (resourceId: string) => progressMap[resourceId]?.completed ?? false,
    [progressMap]
  )

  const toggleComplete = useCallback(
    async (topicId: string, resourceId: string) => {
      const current = progressMap[resourceId]?.completed ?? false
      const newCompleted = !current

      // Optimistic update
      setProgressMap((prev) => ({
        ...prev,
        [resourceId]: {
          ...(prev[resourceId] ?? {
            id: '',
            user_id: '',
            topic_id: topicId,
            resource_id: resourceId,
            notes: null,
            created_at: new Date().toISOString(),
          }),
          completed: newCompleted,
          completed_at: newCompleted ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        } as ResourceProgress,
      }))

      // Persist
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, resourceId, completed: newCompleted }),
      })
    },
    [progressMap]
  )

  const getTopicProgress = useCallback(
    (topicId: string): TopicProgress => {
      const topic = TOPICS.find((t) => t.id === topicId)
      if (!topic) return { topicId, completed: 0, total: 0, percent: 0 }
      const total = topic.resources.length
      const completed = topic.resources.filter((r) => isCompleted(r.id)).length
      return {
        topicId,
        completed,
        total,
        percent: total === 0 ? 0 : Math.round((completed / total) * 100),
      }
    },
    [isCompleted]
  )

  const getOverallProgress = useCallback((): OverallProgress => {
    const allResources = TOPICS.flatMap((t) => t.resources)
    const total = allResources.length
    const completed = allResources.filter((r) => isCompleted(r.id)).length
    return {
      completed,
      total,
      percent: total === 0 ? 0 : Math.round((completed / total) * 100),
    }
  }, [isCompleted])

  const getRecentlyCompleted = useCallback(
    (limit = 5) => {
      return Object.values(progressMap)
        .filter((p) => p.completed && p.completed_at)
        .sort((a, b) => (b.completed_at! > a.completed_at! ? 1 : -1))
        .slice(0, limit)
    },
    [progressMap]
  )

  return {
    loading,
    isCompleted,
    toggleComplete,
    getTopicProgress,
    getOverallProgress,
    getRecentlyCompleted,
  }
}
