export type RcaDomain = 'Transaction Monitoring' | 'KYC/Onboarding' | 'Fraud' | 'Sanctions/AML' | 'Crypto AML'
export type RcaDifficulty = 'medium' | 'hard' | 'expert'

export interface DataReveal {
  question: string   // what you ask the "interviewer"
  answer: string     // what they tell you
  insight: string    // what this means for your hypothesis
}

export interface RcaHypothesis {
  label: string
  description: string
}

export interface RcaQuestion {
  id: string
  title: string
  scenario: string
  domain: RcaDomain
  difficulty: RcaDifficulty
  timeMinutes: number
  context: string
  clarifyingQuestions: string[]
  hypotheses: RcaHypothesis[]
  dataReveals: DataReveal[]
  rootCause: string
  resolution: string
  goodSynthesis: string
}
