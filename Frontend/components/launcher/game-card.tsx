'use client'

import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CarouselItem } from '@/lib/data'

export function GameCard({
  item,
  active,
  depth,
  onSelect,
  onDetails,
}: {
  item: CarouselItem
  active: boolean
  /** 0 = center, 1 = neighbours, 2 = far cards */
  depth: number
  onSelect: () => void
  onDetails: () => void
}) {
  const content = (
    <>
      <Image
        src={item.image}
        alt=""
        fill
        sizes="(max-width: 1600px) 30vw, 480px"
        className={cn(
          'object-cover transition-transform duration-700',
          active ? 'group-hover:scale-[1.04]' : 'scale-100',
        )}
        priority={depth === 0}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-surface-3 via-surface-3/40 to-transparent"
      />
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-background transition-opacity duration-500',
          depth === 0 && 'opacity-0',
          depth === 1 && 'opacity-45 group-hover:opacity-30',
          depth >= 2 && 'opacity-75',
        )}
      />

      {active ? (
        <div className="absolute inset-0 flex flex-col bg-surface-3/88 p-6 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-muted-foreground">{item.category}</p>
          <p className="font-display text-2xl font-extrabold text-foreground">{item.title}</p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-foreground/90">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
                <span className="truncate">{feature}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onDetails}
            className="mt-auto inline-flex w-fit items-center gap-1 font-display text-xs font-bold tracking-[0.18em] text-primary hover:brightness-125"
          >
            ПОДРОБНЕЕ
            <ChevronRight className="size-4" />
          </button>
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col p-6 transition-opacity duration-300',
          active && 'group-hover:opacity-0 group-focus-within:opacity-0',
        )}
      >
        <span className="font-display text-xs font-bold tracking-[0.22em] text-muted-foreground">
          {item.category}
        </span>
        <span
          className={cn(
            'font-display font-black leading-tight tracking-tight text-foreground',
            active ? 'text-4xl' : 'text-3xl',
          )}
        >
          {item.title}
        </span>
      </div>
    </>
  )

  const frame = cn(
    'group relative block size-full overflow-hidden rounded-[1.4rem] bg-surface text-left',
    active
      ? 'ring-[3px] ring-primary shadow-[0_0_60px_-12px_var(--primary)]'
      : 'shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]',
  )

  if (active) {
    return (
      <article aria-label={`${item.title} — выбрано`} className={frame} tabIndex={0}>
        {content}
      </article>
    )
  }

  return (
    <button type="button" onClick={onSelect} aria-label={`Выбрать ${item.title}`} className={frame} tabIndex={depth > 1 ? -1 : 0}>
      {content}
    </button>
  )
}
