'use client'

import { useState, useCallback, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useChat } from '@/hooks/useChat'
import ChatWindow from '@/components/coach/ChatWindow'
import ChatInput from '@/components/coach/ChatInput'
import ScenarioSelector from '@/components/coach/ScenarioSelector'
import type { Scenario } from '@/types/chat'
import { SCENARIO_OPTIONS } from '@/types/chat'
import { getCaseById } from '@/lib/cases-data'
import { RotateCcw, Play } from 'lucide-react'

function generateSessionId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export default function CoachPage() {
  const searchParams = useSearchParams()
  const caseParam = searchParams.get('case')
  const preloadedCase = caseParam ? getCaseById(caseParam) : null

  const [scenario, setScenario] = useState<Scenario>('problem-solving')
  const [sessionId, setSessionId] = useState(() => generateSessionId())
  const [started, setStarted] = useState(false)

  const { messages, isStreaming, sendMessage, clearMessages } = useChat(scenario, sessionId)

  // Auto-start if a case was passed via URL
  useEffect(() => {
    if (preloadedCase && !started) {
      setScenario('problem-solving')
    }
  }, [preloadedCase, started])

  const startSession = useCallback(() => {
    clearMessages()
    setStarted(true)
    const scenarioOption = SCENARIO_OPTIONS.find((o) => o.value === scenario)
    const caseContext = preloadedCase
      ? ` Use this specific case: "${preloadedCase.title}". Problem: ${preloadedCase.problemStatement}`
      : ''
    sendMessage(`[START_SESSION] Please begin the ${scenarioOption?.label ?? 'coaching'} session now.${caseContext}`)
  }, [clearMessages, sendMessage, scenario, preloadedCase])

  const resetSession = useCallback(() => {
    clearMessages()
    setStarted(false)
    setSessionId(generateSessionId())
  }, [clearMessages])

  const handleScenarioChange = (s: Scenario) => {
    if (started) {
      if (confirm('Changing scenario will start a new session. Continue?')) {
        resetSession()
        setScenario(s)
      }
    } else {
      setScenario(s)
    }
  }

  const activeScenario = SCENARIO_OPTIONS.find((o) => o.value === scenario)

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-white font-bold text-lg">AI Interview Coach</h1>
              <p className="text-slate-500 text-xs mt-0.5">
                Powered by Claude · Former Revolut FinCrime hiring manager persona
              </p>
            </div>
            <div className="flex items-center gap-2">
              {started && (
                <button
                  onClick={resetSession}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition-all"
                >
                  <RotateCcw size={12} />
                  New session
                </button>
              )}
              {!started && (
                <button
                  onClick={startSession}
                  className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all"
                >
                  <Play size={12} />
                  Start Session
                </button>
              )}
            </div>
          </div>

          {/* Case banner */}
          {preloadedCase && !started && (
            <div className="mb-3 bg-violet-600/10 border border-violet-500/25 rounded-xl px-4 py-2.5 flex items-center gap-2">
              <span className="text-lg">🧩</span>
              <div>
                <p className="text-violet-300 text-xs font-semibold">{preloadedCase.title}</p>
                <p className="text-slate-500 text-xs">Click Start Session to practice this case</p>
              </div>
            </div>
          )}

          <ScenarioSelector value={scenario} onChange={handleScenarioChange} />

          {activeScenario && (
            <p className="text-slate-600 text-xs mt-2">{activeScenario.description}</p>
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-h-0 max-w-4xl mx-auto w-full">
        <ChatWindow messages={messages.filter((m) => !m.content.startsWith('[START_SESSION]'))} />

        {/* Input */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-800">
          {!started ? (
            <div className="text-center py-4">
              <p className="text-slate-600 text-sm mb-3">
                Select a scenario and click <strong className="text-slate-400">Start Session</strong> to begin
              </p>
            </div>
          ) : (
            <ChatInput onSend={sendMessage} disabled={isStreaming} />
          )}
        </div>
      </div>
    </div>
  )
}
