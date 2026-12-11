import { useCallback, useState } from 'react'
import type { Section, ReadmeConfig } from '@/types'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'

interface EditorProps {
  config: ReadmeConfig
  onConfigChange: (config: ReadmeConfig) => void
}

export default function EditorPage({ config, onConfigChange }: EditorProps) {
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [newSectionTitle, setNewSectionTitle] = useState('')
  const [newSectionContent, setNewSectionContent] = useState('')

  const sync = useCallback((next: Partial<ReadmeConfig>) => {
    onConfigChange({ ...config, ...next })
  }, [config, onConfigChange])

  const handleAddSection = useCallback(() => {
    if (!newSectionTitle) return
    const newSection: Section = {
      id: `section-${Date.now()}`,
      title: newSectionTitle,
      content: newSectionContent,
      visible: true,
    }
    sync({ sections: [...config.sections, newSection] })
    setNewSectionTitle('')
    setNewSectionContent('')
  }, [config.sections, newSectionTitle, newSectionContent, sync])

  const handleRemoveSection = useCallback((id: string) => {
    sync({ sections: config.sections.filter((s) => s.id !== id) })
    if (editingSectionId === id) {
      setEditingSectionId(null)
    }
  }, [config.sections, editingSectionId, sync])

  const handleToggleVisibility = useCallback((id: string) => {
    sync({
      sections: config.sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
    })
  }, [config.sections, sync])

  const handleStartEdit = useCallback((section: Section) => {
    setEditingSectionId(section.id)
    setEditTitle(section.title)
    setEditContent(section.content)
  }, [])

  const handleSaveEdit = useCallback(() => {
    if (!editingSectionId || !editTitle) return
    sync({
      sections: config.sections.map((s) =>
        s.id === editingSectionId ? { ...s, title: editTitle, content: editContent } : s,
      ),
    })
    setEditingSectionId(null)
    setEditTitle('')
    setEditContent('')
  }, [editingSectionId, editTitle, editContent, config.sections, sync])

  const handleCancelEdit = useCallback(() => {
    setEditingSectionId(null)
    setEditTitle('')
    setEditContent('')
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">README Editor</h1>
        <p className="text-token-text-secondary mt-1">
          Build your README interactively. Edit sections, add badges, and export Markdown.
        </p>
      </div>

      <div className="token-card">
        <h3 className="text-sm font-semibold text-token-text mb-4">Project Details</h3>
        <div className="space-y-4">
          <Input
            label="Project Name"
            value={config.projectName}
            onChange={(e) => sync({ projectName: e.target.value })}
            placeholder="e.g. My Awesome Project"
          />
          <Input
            label="Description"
            value={config.description}
            onChange={(e) => sync({ description: e.target.value })}
            placeholder="A brief description..."
          />
        </div>
      </div>

      <div className="token-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-token-text">Sections</h3>
          <div className="flex gap-2">
            <Input
              label=""
              value={newSectionTitle}
              onChange={(e) => setNewSectionTitle(e.target.value)}
              placeholder="Section title"
              className="text-xs p-1.5 w-48"
            />
            <Button onClick={handleAddSection} variant="primary" size="sm">
              Add
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {config.sections.map((section) => (
            <div
              key={section.id}
              className="p-3 border border-token-border rounded-lg bg-token-bg flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={section.visible}
                    onChange={() => handleToggleVisibility(section.id)}
                    className="rounded token-border text-token-accent focus:ring-token-accent"
                  />
                  <span className={`text-sm font-medium ${section.visible ? 'text-token-text' : 'text-token-text-secondary'}`}>
                    {section.title}
                  </span>
                </label>
                {editingSectionId === section.id ? (
                  <div className="flex gap-1">
                    <Button variant="secondary" size="sm" onClick={handleSaveEdit}>
                      Save
                    </Button>
                    <Button variant="danger" size="sm" onClick={handleCancelEdit}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-1">
                    <Button variant="secondary" size="sm" onClick={() => handleStartEdit(section)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleRemoveSection(section.id)}>
                      Remove
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {editingSectionId !== null && (
            <div className="mt-4 p-4 bg-token-surface border token-border rounded-lg">
              <Input
                label="Section Title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="input-field w-full min-h-[100px] mb-2"
                placeholder="Section content (Markdown supported)"
              />
              <div className="text-xs text-token-text-secondary">
                Markdown is supported in section content.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
