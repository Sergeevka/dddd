'use client'

import { useState } from 'react'
import { Check, Copy, Download, Trash2 } from 'lucide-react'
import { account } from '@/lib/data'
import { AccountShell, type AccountSection } from '../account-shell'
import { useLauncher } from '../launcher-context'
import { ActionButton, PageTitle, SectionLabel } from '../primitives'

export function AccountPage() {
  const { navigate } = useLauncher()
  const [section, setSection] = useState<Exclude<AccountSection, 'settings'>>('profile')

  return (
    <AccountShell
      active={section}
      onSelect={(next) => (next === 'settings' ? navigate('settings') : setSection(next))}
    >
      <div key={section} className="page-in">
        {section === 'profile' ? <ProfileSection /> : null}
        {section === 'activity' ? <ActivitySection /> : null}
        {section === 'data' ? <DataSection /> : null}
      </div>
    </AccountShell>
  )
}

function ProfileSection() {
  const { command } = useLauncher()
  const [copied, setCopied] = useState(false)

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(account.helperId.replace(/\s/g, ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Профиль и вход" subtitle="Входите любым способом — аккаунт один." />

      <div className="flex flex-col gap-3">
        <SectionLabel>HELPER ID</SectionLabel>
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface-3 px-5 py-4">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-black text-primary-foreground">
            ID
          </span>
          <span className="font-display text-3xl font-extrabold tracking-[0.2em] text-foreground">{account.helperId}</span>
          <button
            type="button"
            onClick={copyId}
            aria-label="Скопировать HELPER ID"
            className="ml-auto flex size-10 items-center justify-center rounded-xl text-foreground/80 transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            {copied ? <Check className="size-5 text-success" /> : <Copy className="size-5" />}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <SectionLabel>Вход</SectionLabel>
        {account.links.map((link) => (
          <div key={link.id} className="flex items-center gap-4 rounded-2xl bg-surface-2/60 px-5 py-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-surface-3 font-display text-sm font-black text-foreground">
              {link.name.slice(0, 2)}
            </span>
            <span className="font-display font-extrabold tracking-wider text-foreground">{link.name}</span>
            {link.linked ? (
              <span className="ml-auto text-foreground/70">{link.value}</span>
            ) : (
              <button
                type="button"
                onClick={() => command('account:link', `Привязка ${link.name}`, { provider: link.id })}
                className="ml-auto font-display text-sm font-bold tracking-[0.16em] text-primary hover:brightness-125"
              >
                ПРИВЯЗАТЬ
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ActivitySection() {
  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Активность" subtitle="Последние игровые сессии на этом устройстве." />
      <ul className="flex flex-col gap-2">
        {account.activity.map((entry) => (
          <li key={`${entry.game}-${entry.date}`} className="flex items-center gap-4 rounded-2xl bg-surface-2/60 px-5 py-4">
            <span aria-hidden className="size-2 rounded-full bg-primary" />
            <span className="font-display font-bold text-foreground">{entry.game}</span>
            <span className="text-muted-foreground">{entry.date}</span>
            <span className="ml-auto font-display font-bold text-foreground/80">{entry.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function DataSection() {
  const { command } = useLauncher()
  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Мои данные" subtitle="Управление данными аккаунта и локальным кэшем лаунчера." />
      <div className="flex items-center justify-between gap-6 rounded-2xl bg-surface-2/60 px-6 py-5">
        <div>
          <p className="font-display text-lg font-bold text-foreground">Экспорт данных</p>
          <p className="text-muted-foreground">Профиль, настройки и история активности в одном архиве.</p>
        </div>
        <ActionButton onClick={() => command('data:export', 'Экспорт данных')}>
          <Download className="size-4" />
          Экспорт
        </ActionButton>
      </div>
      <div className="flex items-center justify-between gap-6 rounded-2xl bg-surface-2/60 px-6 py-5">
        <div>
          <p className="font-display text-lg font-bold text-foreground">Очистить кэш</p>
          <p className="text-muted-foreground">Удаляет временные файлы. Игры и настройки сохранятся.</p>
        </div>
        <ActionButton variant="ghost" onClick={() => command('data:clear-cache', 'Очистка кэша')}>
          <Trash2 className="size-4" />
          Очистить
        </ActionButton>
      </div>
    </div>
  )
}
