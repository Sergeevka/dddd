
'use client'

import Image from 'next/image'
import { ChevronRight, LockKeyhole, Check } from 'lucide-react'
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

      {active && (
        <div className="absolute inset-0 flex flex-col bg-surface-3/95 p-6 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.2em] text-primary">
              {item.category}
            </p>

            <h3 className="mt-2 font-display text-3xl font-black text-foreground">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              {item.summary}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            {item.features.slice(0, 4).map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-foreground/85"
              >
                <Check className="size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-col gap-1">
              <span className="font-display text-xl font-black text-foreground">
                {item.price}
              </span>
              {item.trial && (
                <span className="text-xs text-success">
                  {item.trial}
                </span>
              )}
            </div>

            <span className="flex items-center gap-1 font-display text-xs font-bold tracking-wider text-primary">
              ПОДРОБНЕЕ
              <ChevronRight className="size-4" />
            </span>
          </div>
        </div>
      )}

      <div
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col p-6 transition-opacity duration-300',
          active && 'group-hover:opacity-0 group-focus-visible:opacity-0',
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

        <span className="mt-2 flex items-center gap-2 text-sm font-semibold text-foreground/80">
          {item.requiresPurchase ? (
            <>
              <LockKeyhole className="size-3.5" />
              {item.price}
            </>
          ) : (
            <>
              <Check className="size-3.5 text-success" />
              БЕСПЛАТНО
            </>
          )}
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
      <button
        type="button"
        onClick={onDetails}
        aria-label={`Открыть ${item.title}`}
        className={frame}
      >
        {content}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Выбрать ${item.title}`}
      className={frame}
      tabIndex={depth > 1 ? -1 : 0}
    >
      {content}
    </button>
  )
}
