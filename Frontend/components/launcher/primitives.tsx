'use client'

import { cn } from '@/lib/utils'
import type { StatusTone } from '@/lib/data'

export function ActionButton({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <button
      type="button"
      className={cn(
        'app-no-drag inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold uppercase tracking-wider transition-all duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40',
        variant === 'primary' &&
          'bg-primary text-primary-foreground shadow-[0_8px_30px_-10px_var(--primary)] hover:brightness-110 hover:shadow-[0_10px_36px_-8px_var(--primary)]',
        variant === 'ghost' &&
          'bg-surface-2 text-foreground/80 hover:bg-surface-2/70 hover:text-foreground',
        size === 'sm' && 'h-9 px-4 text-xs',
        size === 'md' && 'h-11 px-6 text-sm',
        size === 'lg' && 'h-14 min-w-44 px-8 text-base',
        className,
      )}
      {...props}
    />
  )
}

export function StatusIndicator({ tone, label }: { tone: StatusTone; label: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider',
        tone === 'success' && 'text-success',
        tone === 'accent' && 'text-primary',
        tone === 'muted' && 'text-muted-foreground',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-2 rounded-full',
          tone === 'success' && 'bg-success shadow-[0_0_10px_var(--success)]',
          tone === 'accent' && 'bg-primary shadow-[0_0_10px_var(--primary)]',
          tone === 'muted' && 'bg-muted-foreground',
        )}
      />
      {label}
    </span>
  )
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  className,
}: {
  value: T
  options: { value: T; label: React.ReactNode }[]
  onChange: (value: T) => void
  label: string
  className?: string
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('flex gap-1 rounded-2xl bg-surface-2/70 p-1', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200',
              active
                ? 'bg-primary text-primary-foreground shadow-[0_6px_24px_-10px_var(--primary)]'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200',
        checked ? 'bg-primary' : 'bg-surface-2 ring-1 ring-border',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'absolute top-1 left-1 size-5 rounded-full bg-foreground shadow transition-transform duration-200',
          checked && 'translate-x-5',
        )}
      />
    </button>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
      {children}
    </p>
  )
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-display text-3xl font-extrabold text-balance text-foreground">{title}</h1>
      {subtitle ? <p className="text-pretty text-muted-foreground">{subtitle}</p> : null}
    </div>
  )
}

export function Panel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-border bg-surface/80 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] backdrop-blur-sm',
        className,
      )}
      {...props}
    />
  )
}
