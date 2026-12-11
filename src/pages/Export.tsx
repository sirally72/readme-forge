import { useState } from 'react'
import type { ReadmeConfig } from '@/types'
import { generateReadmeMarkdown } from '@/utils/readme'
import { Button } from '@/components/Button'
import { CopyButton } from '@/components/CopyButton'

interface ExportProps {
  config: ReadmeConfig
}

export default function ExportPage({ config }: ExportProps) {
  const [copied, setCopied] = useState(false)
  const markdown = generateReadmeMarkdown(config)

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${config.projectName.toLowerCase().replace(/\s+/g, '-')}-README.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Export README</h1>
        <p className="text-token-text-secondary mt-1">
          Copy or download your generated README as a Markdown file.
        </p>
      </div>

      <div className="token-card max-w-3xl">
        <div className="flex gap-3">
          <CopyButton
            text={markdown}
            onCopy={() => setCopied(true)}
            label={copied ? 'Copied!' : 'Copy Markdown'}
          />
          <Button onClick={handleDownload} variant="primary">
            Download .md
          </Button>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-token-surface border border-token-border text-sm text-token-text-secondary">
          {copied ? '✓ Copied to clipboard!' : 'Click Copy Markdown to copy the full README source.'}
        </div>
      </div>

      <div className="token-card max-w-3xl">
        <h3 className="text-sm font-semibold text-token-text mb-4">Markdown Source</h3>
        <div className="relative">
          <textarea
            value={markdown}
            readOnly
            className="input-field w-full min-h-[350px] font-mono text-xs p-4"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  )
}
