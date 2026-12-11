import type { ReadmeConfig } from '@/types'
import { generateReadmeMarkdown } from '@/utils/readme'
import { Button } from '@/components/Button'
import { CopyButton } from '@/components/CopyButton'

interface PreviewProps {
  config: ReadmeConfig
}

export default function PreviewPage({ config }: PreviewProps) {
  const markdown = generateReadmeMarkdown(config)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-token-text">README Preview</h1>
          <p className="text-token-text-secondary mt-1">
            Live preview of your generated README. Edit sections in the Editor to see changes here.
          </p>
        </div>
        <div className="flex gap-2">
          <CopyButton text={markdown} />
          <Button variant="secondary" onClick={() => {}}>
            Export
          </Button>
        </div>
      </div>

      <div className="token-card max-w-3xl">
        <div className="prose prose-token max-w-none p-6">
          {markdown || '<p class="text-token-text-secondary">No content yet. Add sections in the Editor.</p>'}
        </div>
      </div>

      <div className="token-card max-w-3xl">
        <h3 className="text-sm font-semibold text-token-text mb-4">Markdown Source</h3>
        <div className="relative">
          <textarea
            value={markdown}
            readOnly
            className="input-field w-full min-h-[300px] font-mono text-xs p-4"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  )
}
