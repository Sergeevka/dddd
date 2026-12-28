
'use client'

import Image from 'next/image'
import { Headphones, Minus, Settings, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Page } from '@/lib/data'
import { account } from '@/lib/data'
import { navLabels } from '@/lib/settings'
import { sendToHost } from '@/lib/bridge'
import { useLauncher } from './launcher-context'

const navOrder: Exclude<Page, 'settings'>[] = [
  'home',
  'library',
  'games',
  'tools',
  'notifications',
  'account',
]

export function TopNavigation() {
  const { page, navigate, settings, unreadCount, command } = useLauncher()
  const labels = navLabels[settings.language]

  return (
    <header
      className="app-drag relative z-20 flex h-16 shrink-0 cursor-move items-center gap-8 border-b border-primary/15 px-8"
      onMouseDown={(event) => {
        if (event.button !== 0) return

        const target = event.target as HTMLElement

        if (target.closest('.app-no-drag')) return

        sendToHost('window:drag')
      }}
    >
      <button
        type="button"
        onClick={() => navigate('home')}
        aria-label="HELPER PLAYER — главная"
        className="app-no-drag flex size-10 items-center justify-center rounded-xl bg-primary font-display text-2xl font-black text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-transform hover:scale-105"
      >
        H
      </button>

      <nav aria-label="Основная навигация" className="app-no-drag flex items-center gap-7">
        {navOrder.map((key) => {
          const active = page === key || (key === 'account' && page === 'settings')

          return (
            <button
              key={key}
              type="button"
              onClick={() => navigate(key)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group relative flex items-center gap-2 font-display text-[13px] font-bold tracking-[0.08em] transition-colors',
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'size-1.5 rounded-full bg-primary transition-all duration-300',
                  active ? 'scale-100 opacity-100' : 'w-0 scale-0 opacity-0',
                )}
              />
              {labels[key]}

              {key === 'notifications' && unreadCount > 0 ? (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-[10px] text-primary">
                  {unreadCount}
                  <span className="sr-only"> непрочитанных</span>
                </span>
              ) : null}
            </button>
          )
        })}
      </nav>

      <div className="app-no-drag ml-auto flex items-center gap-3">
        <button
          type="button"
          onClick={() => command('support:open', 'Открытие поддержки')}
          aria-label="Поддержка"
          className="flex size-10 items-center justify-center rounded-full bg-surface-2/80 text-muted-foreground transition-colors hover:text-foreground"
        >
          <Headphones className="size-[18px]" />
        </button>

        <div className="flex items-center gap-1 rounded-full bg-surface-2/80 p-1 pr-2">
          <button
            type="button"
            onClick={() => navigate('account')}
            aria-label="Аккаунт"
            className="overflow-hidden rounded-full ring-2 ring-transparent transition hover:ring-primary/60"
          >
            <Image src={account.avatar} alt="" width={32} height={32} className="size-8 object-cover" />
          </button>

          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="Настройки"
            aria-current={page === 'settings' ? 'page' : undefined}
            className={cn(
              'flex size-8 items-center justify-center rounded-full transition-colors',
              page === 'settings' ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Settings className="size-[18px]" />
          </button>
        </div>

        <span aria-hidden className="mx-2 h-6 w-px bg-border" />

        <div className="flex items-center">
          <WindowButton label="Свернуть" onClick={() => command('window:minimize', 'Свернуть окно')}>
            <Minus className="size-4" />
          </WindowButton>

          <WindowButton
            label="Закрыть"
            danger
            onClick={() => command('window:close', 'Закрыть лаунчер')}
          >
            <X className="size-4" />
          </WindowButton>
        </div>
      </div>
    </header>
  )
}

function WindowButton({
  children,
  label,
  onClick,
  danger,
}: {
  children: React.ReactNode
  label: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'flex h-9 w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors',
        danger
          ? 'hover:bg-destructive/80 hover:text-foreground'
          : 'hover:bg-surface-2 hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}
