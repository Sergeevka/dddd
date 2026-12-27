'use client'

import { useState } from 'react'
import { Camera, Crosshair, Gauge, Keyboard, MessageSquare, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'
import { tools, type Tool } from '@/lib/data'
import { useLauncher } from '../launcher-context'
import { PageTitle, Panel, Toggle } from '../primitives'

const icons: Record<Tool['icon'], React.ComponentType<{ className?: string }>> = {
  gauge: Gauge,
  crosshair: Crosshair,
  camera: Camera,
  keyboard: Keyboard,
  mic: Mic,
  message: MessageSquare,
}

export function ToolsPage() {
  const { command } = useLauncher()
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(tools.map((tool) => [tool.id, tool.enabledByDefault])),
  )
  const activeCount = Object.values(enabled).filter(Boolean).length

  const toggle = (tool: Tool, value: boolean) => {
    setEnabled((current) => ({ ...current, [tool.id]: value }))
    command('tool:toggle', `${tool.name}: ${value ? 'включено' : 'выключено'}`, { toolId: tool.id, enabled: value })
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 px-8 pt-8 pb-6">
      <div className="flex items-end justify-between">
        <PageTitle title="Инструменты" subtitle="Модули, работающие поверх игры." />
        <p className="font-display text-sm font-bold tracking-[0.14em] text-muted-foreground">
          АКТИВНО <span className="text-primary">{activeCount}</span> / {tools.length}
        </p>
      </div>

      <Panel className="thin-scroll min-h-0 flex-1 overflow-y-auto p-3">
        <ul className="flex flex-col gap-2">
          {tools.map((tool) => {
            const Icon = icons[tool.icon]
            const on = enabled[tool.id]
            return (
              <li
                key={tool.id}
                className="flex items-center gap-5 rounded-2xl px-5 py-4 transition-colors hover:bg-surface-2/60"
              >
                <span
                  className={cn(
                    'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors',
                    on ? 'bg-primary/15 text-primary' : 'bg-surface-2 text-muted-foreground',
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="font-display text-lg font-bold text-foreground">{tool.name}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{tool.description}</span>
                </div>
                <kbd className="rounded-lg border border-border bg-surface-3 px-3 py-1.5 font-display text-xs font-bold tracking-wider text-foreground/80">
                  {tool.hotkey}
                </kbd>
                <Toggle label={tool.name} checked={on} onChange={(value) => toggle(tool, value)} />
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
