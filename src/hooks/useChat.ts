'use client'

import { useState, useCallback, useRef } from 'react'
import type { ChatMessage, Scenario } from '@/types/chat'

export function useChat(scenario: Scenario, sessionId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isStreaming) return

      const userMessage: ChatMessage = { role: 'user', content }
      const newMessages = [...messages, userMessage]
      setMessages(newMessages)
      setIsStreaming(true)

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newMessages,
            scenario,
            sessionId,
          }),
          signal: controller.signal,
        })

        if (!response.ok || !response.body) {
          throw new Error('Stream failed')
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let assistantText = ''

        // Add placeholder for assistant message
        setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const lines = decoder.decode(value, { stream: true }).split('\n')
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const payload = line.slice(6).trim()
            if (payload === '[DONE]') break
            try {
              const { text } = JSON.parse(payload)
              if (text) {
                assistantText += text
                setMessages((prev) => [
                  ...prev.slice(0, -1),
                  { role: 'assistant', content: assistantText },
                ])
              }
            } catch {
              // ignore parse errors from partial chunks
            }
          }
        }

        // Persist both messages to Supabase
        const finalMessages: ChatMessage[] = [
          ...newMessages,
          { role: 'assistant', content: assistantText },
        ]
        await fetch('/api/chat/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, scenario, messages: finalMessages }),
        })
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setMessages((prev) => [
            ...prev.slice(0, -1),
            { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
          ])
        }
      } finally {
        setIsStreaming(false)
        abortRef.current = null
      }
    },
    [messages, isStreaming, scenario, sessionId]
  )

  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  return { messages, isStreaming, sendMessage, clearMessages }
}
