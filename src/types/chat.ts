export type Scenario =
  | 'general'
  | 'aml-case-study'
  | 'behavioral-star'
  | 'product-sense'
  | 'technical-fincrime'
  | 'problem-solving'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatSession {
  id: string
  user_id: string
  title: string
  scenario: Scenario | null
  created_at: string
  updated_at: string
}

export interface ScenarioOption {
  value: Scenario
  label: string
  description: string
  icon: string
}

export const SCENARIO_OPTIONS: ScenarioOption[] = [
  {
    value: 'problem-solving',
    label: 'Problem Solving',
    description: 'Simulate the full 45-min Revolut PS interview with FinCrime cases',
    icon: '🧩',
  },
  {
    value: 'general',
    label: 'Free Coaching',
    description: 'Open-ended Q&A and topic review',
    icon: '💬',
  },
  {
    value: 'aml-case-study',
    label: 'AML Case Study',
    description: 'Walk through real flagged-customer scenarios',
    icon: '🔍',
  },
  {
    value: 'behavioral-star',
    label: 'Behavioral (STAR)',
    description: 'Practice Revolut-style behavioral questions',
    icon: '⭐',
  },
  {
    value: 'product-sense',
    label: 'Product Sense',
    description: 'Roadmap, prioritisation, metrics challenges',
    icon: '🗺️',
  },
  {
    value: 'technical-fincrime',
    label: 'FinCrime Knowledge',
    description: 'Test depth on AML/KYC/regulations',
    icon: '📋',
  },
]
