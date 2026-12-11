import type { Badge, ReadmeConfig, Section } from '@/types'
import { DEFAULT_BADGE_COLORS } from '@/types'

export function generateBadgeMarkdown(badge: Badge): string {
  const color = DEFAULT_BADGE_COLORS[badge.color]
  const encodedLabel = encodeURIComponent(badge.label)
  const encodedMessage = encodeURIComponent(badge.message)
  if (badge.link) {
    return `[![${badge.label}](https://img.shields.io/badge/${encodedLabel}-${encodedMessage}-${color.slice(1)}?style=for-the-badge)](${badge.link})`
  }
  return `![${badge.label}](https://img.shields.io/badge/${encodedLabel}-${encodedMessage}-${color.slice(1)}?style=for-the-badge)`
}

export function generateReadmeMarkdown(config: ReadmeConfig): string {
  const lines: string[] = []

  // Title
  lines.push(`# ${config.projectName}`)
  lines.push('')

  // Description
  if (config.description) {
    lines.push(`> ${config.description}`)
    lines.push('')
  }

  // Badges
  if (config.badges && config.badges.length > 0) {
    lines.push(config.badges.map(generateBadgeMarkdown).join(' '))
    lines.push('')
  }

  // Table of contents
  const visibleSections: Section[] = config.sections.filter((s: Section) => s.visible)
  if (visibleSections.length > 0) {
    lines.push('## Table of Contents')
    lines.push('')
    visibleSections.forEach((s: Section) => {
      const anchor = s.title.toLowerCase().replace(/\s+/g, '-')
      lines.push(`- [${s.title}](#${anchor})`)
    })
    lines.push('')
  }

  // Sections
  visibleSections.forEach((s: Section) => {
    lines.push(`## ${s.title}`)
    lines.push('')
    lines.push(s.content)
    lines.push('')
  })

  // Installation
  if (config.installation) {
    lines.push('## Installation')
    lines.push('')
    lines.push('```bash')
    lines.push(config.installation)
    lines.push('```')
    lines.push('')
  }

  // Usage
  if (config.usage) {
    lines.push('## Usage')
    lines.push('')
    lines.push(config.usage)
    lines.push('')
  }

  // License
  if (config.license) {
    lines.push('## License')
    lines.push('')
    lines.push(config.license)
    lines.push('')
  }

  // Author
  if (config.author) {
    lines.push('---')
    lines.push('')
    lines.push(`Made with ❤️ by ${config.author}`)
  }

  return lines.join('\n')
}

export function getDefaultConfig(): ReadmeConfig {
  return {
    projectName: 'My Awesome Project',
    description: 'A brief description of your project goes here.',
    badges: [
      { label: 'License', message: 'MIT', color: 'blue' },
      { label: 'Version', message: '1.0.0', color: 'green' },
    ],
    sections: [
      { id: 'features', title: 'Features', content: '- Feature 1\n- Feature 2\n- Feature 3', visible: true },
      { id: 'installation-section', title: 'Installation', content: '```bash\nnpm install my-project\n```', visible: true },
      { id: 'usage-section', title: 'Usage', content: '```js\nimport { myProject } from "my-project"\n```', visible: true },
    ],
    installation: 'npm install my-project',
    usage: '```js\nimport { myProject } from "my-project"\n```',
    license: 'MIT',
    author: 'Your Name',
  }
}
