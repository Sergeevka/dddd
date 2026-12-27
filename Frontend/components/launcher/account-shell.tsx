'use client'

import Image from 'next/image'
import { Activity, Database, LogOut, Settings, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { account } from '@/lib/data'
import { useLauncher } from './launcher-context'
import { Panel } from './primitives'

export type AccountSection = 'profile' | 'activity' | 'data' | 'settings'

const items: { key: AccountSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'profile', label: 'Профиль и вход', icon: User },
  { key: 'activity', label: 'Активность', icon: Activity },
  { key: 'data', label: 'Мои данные', icon: Database },
  { key: 'settings', label: 'Настройки', icon: Settings },
]

export function AccountShell({
  active,
  onSelect,
  children,
}: {
  active: AccountSection
  onSelect: (section: AccountSection) => void
  children: React.ReactNode
}) {
  const { command } = useLauncher()

  return (
    <div className="flex min-h-0 flex-1 gap-6 px-8 pt-8 pb-6">
      <Panel className="flex w-80 shrink-0 flex-col p-5">
        <div className="flex items-center gap-4 px-3 pt-3 pb-6">
          <Image src={account.avatar} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-lg font-bold text-foreground">{account.name}</span>
            <span className="text-sm text-muted-foreground">{account.provider}</span>
          </div>
        </div>

        <nav aria-label="Разделы аккаунта" className="flex flex-col gap-1">
          {items.map(({ key, label, icon: Icon }) => {
            const isActive = key === active
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelect(key)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-4 rounded-2xl px-5 py-3.5 font-display font-bold transition-colors',
                  isActive ? 'bg-primary/12 text-primary' : 'text-foreground/70 hover:bg-surface-2/60 hover:text-foreground',
                )}
              >
                <Icon className="size-5" />
                {label}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => command('account:logout', 'Выход из аккаунта')}
          className="mt-auto flex items-center gap-4 rounded-2xl px-5 py-3.5 font-display font-bold text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="size-5" />
          Выйти
        </button>
      </Panel>

      <Panel className="thin-scroll min-h-0 flex-1 overflow-y-auto px-10 py-8">{children}</Panel>
    </div>
  )
}
