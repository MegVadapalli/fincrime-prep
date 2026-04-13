'use client'

import { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'
import type { ChatMessage as ChatMessageType } from '@/types/chat'

interface Props {
  messages: ChatMessageType[]
}

export default function ChatWindow({ messages }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-sm">
          <div className="text-4xl mb-3">🤖</div>
          <p className="text-slate-400 text-sm font-medium mb-1">Your AI Interview Coach</p>
          <p className="text-slate-600 text-xs leading-relaxed">
            Select a scenario above and click &ldquo;Start Session&rdquo; to begin. The coach will guide you through realistic interview practice for the Revolut FinCrime Senior PO role.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((msg, i) => (
        <ChatMessage key={i} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
