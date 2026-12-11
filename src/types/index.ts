export interface Badge {
  label: string
  message: string
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray'
  link?: string
}

export interface Section {
  id: string
  title: string
  content: string
  visible: boolean
}

export interface ReadmeConfig {
  projectName: string
  description: string
  badges: Badge[]
  sections: Section[]
  installation?: string
  usage?: string
  license?: string
  author?: string
}

export const DEFAULT_BADGE_COLORS: Record<string, string> = {
  blue: '#007ec6',
  green: '#34d399',
  red: '#f87171',
  yellow: '#facc15',
  purple: '#a855f7',
  gray: '#6b7280',
}
