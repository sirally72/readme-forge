import { describe, it, expect } from 'vitest'
import type { Badge, ReadmeConfig, Section } from '@/types'
import {
  generateBadgeMarkdown,
  generateReadmeMarkdown,
  getDefaultConfig,
} from '@/utils/readme'
import { DEFAULT_BADGE_COLORS } from '@/types'

describe('generateBadgeMarkdown', () => {
  it('renders a shields.io image markdown for a badge without a link', () => {
    const badge: Badge = { label: 'License', message: 'MIT', color: 'blue' }
    const result = generateBadgeMarkdown(badge)
    expect(result).toBe(
      `![License](https://img.shields.io/badge/License-MIT-${DEFAULT_BADGE_COLORS['blue'].slice(1)}?style=for-the-badge)`,
    )
  })

  it('wraps the badge in a link when a link is provided', () => {
    const badge: Badge = { label: 'License', message: 'MIT', color: 'green', link: 'https://example.com' }
    const result = generateBadgeMarkdown(badge)
    expect(result).toBe(
      `[![License](https://img.shields.io/badge/License-MIT-${DEFAULT_BADGE_COLORS['green'].slice(1)}?style=for-the-badge)](https://example.com)`,
    )
  })

  it('encodes spaces and special characters in label and message', () => {
    const badge: Badge = { label: 'My Label', message: '1.0.0 (beta)', color: 'red' }
    const result = generateBadgeMarkdown(badge)
    expect(result).toContain('My%20Label')
    expect(result).toContain('1.0.0%20(beta)')
  })
})

describe('generateReadmeMarkdown', () => {
  const baseConfig: ReadmeConfig = {
    projectName: 'Test Project',
    description: 'A test project.',
    badges: [{ label: 'License', message: 'MIT', color: 'blue' }],
    sections: [
      { id: 's1', title: 'Features', content: '- Feature A\n- Feature B', visible: true },
      { id: 's2', title: 'Hidden', content: 'secret', visible: false },
    ],
  }

  it('includes the project title as h1', () => {
    const result = generateReadmeMarkdown(baseConfig)
    expect(result).toContain('# Test Project')
  })

  it('includes the description as a blockquote', () => {
    const result = generateReadmeMarkdown(baseConfig)
    expect(result).toContain('> A test project.')
  })

  it('includes badges on their own line', () => {
    const result = generateReadmeMarkdown(baseConfig)
    expect(result).toContain('![License](https://img.shields.io')
  })

  it('lists only visible sections in the table of contents', () => {
    const result = generateReadmeMarkdown(baseConfig)
    expect(result).toContain('- [Features](#features)')
    expect(result).not.toContain('Hidden')
  })

  it('renders visible section content', () => {
    const result = generateReadmeMarkdown(baseConfig)
    expect(result).toContain('## Features')
    expect(result).toContain('- Feature A')
    expect(result).not.toContain('secret')
  })

  it('omits optional sections when not provided', () => {
    const config: ReadmeConfig = {
      projectName: 'Minimal',
      description: '',
      badges: [],
      sections: [],
    }
    const result = generateReadmeMarkdown(config)
    expect(result).toBe('# Minimal\n')
  })
})

describe('getDefaultConfig', () => {
  it('returns a valid default config', () => {
    const config = getDefaultConfig()
    expect(typeof config.projectName).toBe('string')
    expect(typeof config.description).toBe('string')
    expect(Array.isArray(config.badges)).toBe(true)
    expect(Array.isArray(config.sections)).toBe(true)
    expect(config.badges.length).toBeGreaterThan(0)
    expect(config.sections.length).toBeGreaterThan(0)
    config.sections.forEach((s: Section) => {
      expect(typeof s.id).toBe('string')
      expect(typeof s.title).toBe('string')
      expect(typeof s.content).toBe('string')
      expect(typeof s.visible).toBe('boolean')
    })
  })
})
