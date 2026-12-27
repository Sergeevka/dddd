'use client'

import { Play } from 'lucide-react'
import type { CarouselItem } from '@/lib/data'
import { ActionButton, StatusIndicator } from './primitives'

export function GameInformationPanel({
  item,
  onAction,
}: {
  item: CarouselItem
  onAction: () => void
}) {
  return (
    <section
      aria-live="polite"
      className="mx-8 flex shrink-0 items-center gap-8 rounded-3xl border border-border bg-surface/90 px-10 py-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]"
    >
      <div key={item.id} className="page-in flex min-w-0 flex-1 flex-col">
        <p className="font-display text-xs font-bold tracking-[0.22em] text-muted-foreground">
          HELPER PLAYER · {item.category}
        </p>
        <h2 className="font-display text-3xl font-black tracking-tight text-foreground">{item.title}</h2>
        <p className="mt-1 truncate text-base leading-relaxed text-foreground/75">{item.description}</p>
      </div>

      <span aria-hidden className="h-16 w-px shrink-0 bg-border" />

      <div className="flex shrink-0 items-center gap-8">
        <StatusIndicator tone={item.status.tone} label={item.status.label} />
        <ActionButton size="lg" onClick={onAction}>
          {item.action.kind === 'launch' ? <Play className="size-4 fill-current" /> : null}
          {item.action.label}
        </ActionButton>
      </div>
    </section>
  )
}
