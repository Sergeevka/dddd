'use client'

import { useState } from 'react'
import { Bell, CheckCheck, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLauncher } from '../launcher-context'
import { ActionButton, PageTitle, Panel, Segmented } from '../primitives'

export function NotificationsPage() {
  const { notifications, setNotifications, unreadCount } = useLauncher()
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const visible = filter === 'unread' ? notifications.filter((n) => n.unread) : notifications

  const markRead = (id: string) =>
    setNotifications((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n)))
  const remove = (id: string) => setNotifications((list) => list.filter((n) => n.id !== id))

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 px-8 pt-8 pb-6">
      <div className="flex items-end justify-between gap-6">
        <PageTitle
          title="Уведомления"
          subtitle={unreadCount > 0 ? `Непрочитанных: ${unreadCount}` : 'Все уведомления прочитаны.'}
        />
        <div className="flex items-center gap-3">
          <Segmented
            label="Фильтр уведомлений"
            value={filter}
            onChange={setFilter}
            className="w-80"
            options={[
              { value: 'all', label: 'Все' },
              { value: 'unread', label: 'Новые' },
            ]}
          />
          <ActionButton
            variant="ghost"
            disabled={unreadCount === 0}
            onClick={() => setNotifications((list) => list.map((n) => ({ ...n, unread: false })))}
          >
            <CheckCheck className="size-4" />
            Прочитать все
          </ActionButton>
        </div>
      </div>

      <Panel className="thin-scroll min-h-0 flex-1 overflow-y-auto p-3">
        {visible.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-muted-foreground">
            <Bell className="size-8" />
            <p>Здесь пока пусто.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {visible.map((n) => (
              <li key={n.id} className="group relative">
                <button
                  type="button"
                  onClick={() => markRead(n.id)}
                  className={cn(
                    'flex w-full items-start gap-5 rounded-2xl px-5 py-4 pr-16 text-left transition-colors',
                    n.unread ? 'bg-surface-2/70 hover:bg-surface-2' : 'hover:bg-surface-2/50',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'mt-2 size-2 shrink-0 rounded-full',
                      n.unread ? 'bg-primary shadow-[0_0_10px_var(--primary)]' : 'bg-transparent',
                    )}
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className={cn('font-display text-lg font-bold', n.unread ? 'text-foreground' : 'text-foreground/70')}>
                        {n.title}
                        {n.unread ? <span className="sr-only"> (не прочитано)</span> : null}
                      </span>
                      <span className="shrink-0 text-sm text-muted-foreground">{n.time}</span>
                    </span>
                    <span className="text-pretty leading-relaxed text-muted-foreground">{n.text}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => remove(n.id)}
                  aria-label={`Удалить уведомление «${n.title}»`}
                  className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition hover:bg-surface-3 hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}
