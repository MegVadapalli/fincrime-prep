export type CaseDifficulty = 'medium' | 'hard' | 'expert'
export type CaseDomain = 'APP Fraud' | 'KYC/PEP' | 'Crypto AML' | 'Mule Detection' | 'Vendor Risk'

export interface DataHint {
  trigger: string   // what question the candidate should ask
  data: string      // what the interviewer reveals
}

export interface SolutionOption {
  label: string
  description: string
  tradeoff: string
}

export interface PracticeCase {
  id: string
  title: string
  domain: CaseDomain
  difficulty: CaseDifficulty
  duration: string
  overview: string
  problemStatement: string
  keyNumbers: string[]
  rootCauses: string[]
  dataHints: DataHint[]
  solutions: SolutionOption[]
  goodSynthesis: string
  regulatoryContext: string[]
}
