export type ResourceType = 'article' | 'video' | 'doc' | 'book' | 'podcast' | 'tool'
export type Priority = 'essential' | 'recommended' | 'optional'

export interface Resource {
  id: string
  title: string
  url: string
  type: ResourceType
  estimatedMinutes: number
  description: string
  priority: Priority
  tags: string[]
}

export interface Topic {
  id: string
  title: string
  description: string
  icon: string
  order: number
  estimatedHours: number
  resources: Resource[]
}
