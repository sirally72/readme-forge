import { useCallback, useState } from 'react'
import type { Badge, ReadmeConfig } from '@/types'
import { DEFAULT_BADGE_COLORS } from '@/types'
import { generateBadgeMarkdown } from '@/utils/readme'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Select } from '@/components/Select'

const COLORS: Array<{ value: Badge['color']; label: string }> = [
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'red', label: 'Red' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'purple', label: 'Purple' },
  { value: 'gray', label: 'Gray' },
]

interface BadgesProps {
  config: ReadmeConfig
  onConfigChange: (config: ReadmeConfig) => void
}

export default function BadgesPage({ config, onConfigChange }: BadgesProps) {
  const [newLabel, setNewLabel] = useState('')
  const [newMessage, setNewMessage] = useState('')
  const [newColor, setNewColor] = useState<Badge['color']>('blue')
  const [newLink, setNewLink] = useState('')
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editLabel, setEditLabel] = useState('')
  const [editMessage, setEditMessage] = useState('')
  const [editColor, setEditColor] = useState<Badge['color']>('blue')
  const [editLink, setEditLink] = useState('')

  const sync = useCallback((next: Partial<ReadmeConfig>) => {
    onConfigChange({ ...config, ...next })
  }, [config, onConfigChange])

  const handleAdd = useCallback(() => {
    if (!newLabel || !newMessage) return
    const newBadge: Badge = {
      label: newLabel,
      message: newMessage,
      color: newColor,
      link: newLink || undefined,
    }
    sync({ badges: [...config.badges, newBadge] })
    setNewLabel('')
    setNewMessage('')
    setNewColor('blue')
    setNewLink('')
  }, [config.badges, newLabel, newMessage, newColor, newLink, sync])

  const handleRemove = useCallback((index: number) => {
    sync({ badges: config.badges.filter((_, i) => i !== index) })
    if (editingIndex === index) {
      setEditingIndex(null)
    }
  }, [config.badges, editingIndex, sync])

  const handleStartEdit = useCallback((index: number) => {
    const badge = config.badges[index]
    setEditingIndex(index)
    setEditLabel(badge.label)
    setEditMessage(badge.message)
    setEditColor(badge.color)
    setEditLink(badge.link ?? '')
  }, [config.badges])

  const handleSaveEdit = useCallback(() => {
    if (editingIndex === null || !editLabel || !editMessage) return
    sync({
      badges: config.badges.map((b, i) =>
        i === editingIndex
          ? { ...b, label: editLabel, message: editMessage, color: editColor, link: editLink || undefined }
          : b,
      ),
    })
    setEditingIndex(null)
    setEditLabel('')
    setEditMessage('')
    setEditColor('blue')
    setEditLink('')
  }, [editingIndex, editLabel, editMessage, editColor, editLink, config.badges, sync])

  const handleCancelEdit = useCallback(() => {
    setEditingIndex(null)
    setEditLabel('')
    setEditMessage('')
    setEditColor('blue')
    setEditLink('')
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Badge Generator</h1>
        <p className="text-token-text-secondary mt-1">
          Create shields.io badges for your README. Each badge renders as a markdown image.
        </p>
      </div>

      <div className="token-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-sm font-semibold text-token-text mb-2">Add Badge</h3>
            <p className="text-xs text-token-text-secondary">
              Shields.io style badges for your project README.
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto flex-wrap">
            <Input
              label="Label"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g. License"
              className="text-xs p-1.5 min-w-[150px]"
            />
            <Input
              label="Message"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="e.g. MIT"
              className="text-xs p-1.5 min-w-[150px]"
            />
            <Select
              label="Color"
              value={newColor}
              onChange={(e) => setNewColor(e.target.value as Badge['color'])}
            >
              {COLORS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
            <Input
              label="Link (optional)"
              value={newLink}
              onChange={(e) => setNewLink(e.target.value)}
              placeholder="https://..."
              className="text-xs p-1.5 min-w-[150px]"
            />
            <Button onClick={handleAdd} variant="primary">
              Add Badge
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {config.badges.map((badge, index) => (
            <div
              key={index}
              className="p-3 border border-token-border rounded-lg bg-token-bg flex items-center justify-between"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-medium shrink-0"
                  style={{
                    backgroundColor: DEFAULT_BADGE_COLORS[badge.color],
                    color: '#ffffff',
                  }}
                >
                  {badge.label}
                </div>
                <span className="text-xs text-token-text-secondary truncate">{badge.message}</span>
                {badge.link && (
                  <span className="text-xs text-token-accent truncate">{badge.link}</span>
                )}
                {editingIndex === index ? (
                  <div className="flex gap-1 ml-3 shrink-0">
                    <Button variant="secondary" size="sm" onClick={handleSaveEdit}>
                      Save
                    </Button>
                    <Button variant="danger" size="sm" onClick={handleCancelEdit}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-1 ml-3 shrink-0">
                    <Button variant="secondary" size="sm" onClick={() => handleStartEdit(index)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleRemove(index)}>
                      Remove
                    </Button>
                  </div>
                )}
              </div>
              <div className="text-right text-[10px] text-token-text-secondary shrink-0 whitespace-nowrap">
                {generateBadgeMarkdown(badge)}
              </div>
            </div>
          ))}

          {editingIndex !== null && (
            <div className="mt-4 p-4 bg-token-surface border token-border rounded-lg">
              <Input
                label="Label"
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
              />
              <Input
                label="Message"
                value={editMessage}
                onChange={(e) => setEditMessage(e.target.value)}
              />
              <Select
                label="Color"
                value={editColor}
                onChange={(e) => setEditColor(e.target.value as Badge['color'])}
              >
                {COLORS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </Select>
              <Input
                label="Link (optional)"
                value={editLink}
                onChange={(e) => setEditLink(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
