'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CarouselItem } from '@/lib/data'
import { GameCard } from './game-card'

/** Horizontal offset (in card widths) and scale for each slot distance. */
const SLOTS: Record<number, { x: number; scale: number; opacity: number; z: number }> = {
  0: { x: 0, scale: 1, opacity: 1, z: 30 },
  1: { x: 1.02, scale: 0.84, opacity: 1, z: 20 },
  2: { x: 1.86, scale: 0.7, opacity: 0.55, z: 10 },
}

function slotOffset(index: number, selected: number, total: number) {
  let diff = index - selected
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

export function GameCarousel({
  items,
  selected,
  onSelect,
  onDetails,
}: {
  items: CarouselItem[]
  selected: number
  onSelect: (index: number) => void
  onDetails: (item: CarouselItem) => void
}) {
  const total = items.length
  const prev = () => onSelect((selected - 1 + total) % total)
  const next = () => onSelect((selected + 1) % total)

  return (
    <section aria-roledescription="carousel" aria-label="Издания HELPER PLAYER" className="flex min-h-0 flex-1 flex-col">
      <div
        className="relative min-h-0 flex-1"
        style={{ containerType: 'size' }}
      >
        <div
          className="absolute inset-0"
          style={
            {
              '--card-h': 'min(92cqh, 38cqw)',
              '--card-w': 'calc(var(--card-h) * 0.75)',
            } as React.CSSProperties
          }
        >
          {items.map((item, index) => {
            const offset = slotOffset(index, selected, total)
            const depth = Math.min(Math.abs(offset), 2)
            const slot = SLOTS[depth]
            const direction = Math.sign(offset)
            return (
              <div
                key={item.id}
                className="absolute top-1/2 left-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.24,1)]"
                style={{
                  width: 'var(--card-w)',
                  height: 'var(--card-h)',
                  zIndex: slot.z,
                  opacity: slot.opacity,
                  transform: `translate(-50%, -50%) translateX(calc(var(--card-w) * ${direction * slot.x})) scale(${slot.scale})`,
                }}
                aria-hidden={depth > 1 ? true : undefined}
              >
                <GameCard
                  item={item}
                  active={offset === 0}
                  depth={depth}
                  onSelect={() => onSelect(index)}
                  onDetails={() => onDetails(item)}
                />
              </div>
            )
          })}
        </div>

        <CarouselArrow side="left" onClick={prev} />
        <CarouselArrow side="right" onClick={next} />
      </div>

      <div className="flex h-14 shrink-0 items-center justify-center gap-2.5" role="tablist" aria-label="Выбор издания">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === selected}
            aria-label={item.title}
            onClick={() => onSelect(index)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              index === selected ? 'w-7 bg-primary' : 'w-2 bg-muted-foreground/50 hover:bg-muted-foreground',
            )}
          />
        ))}
      </div>
    </section>
  )
}

function CarouselArrow({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Предыдущее издание' : 'Следующее издание'}
      className={cn(
        'absolute top-1/2 z-40 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-surface-2/90 text-foreground shadow-lg backdrop-blur transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-95',
        side === 'left' ? 'left-6' : 'right-6',
      )}
    >
      <Icon className="size-5" />
    </button>
  )
}
