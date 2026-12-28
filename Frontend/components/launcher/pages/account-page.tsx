
'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Download, Trash2, LogOut, UserRound, ShieldCheck } from 'lucide-react'
import { account } from '@/lib/data'
import { AccountShell, type AccountSection } from '../account-shell'
import { useLauncher } from '../launcher-context'
import { ActionButton, PageTitle, SectionLabel } from '../primitives'
import { register, login, getMe, logout, type AuthUser } from '@/lib/auth'

const TOKEN_KEY = 'helper_player_token'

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
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      const token = localStorage.getItem(TOKEN_KEY)

      if (!token) {
        if (!cancelled) setLoading(false)
        return
      }

      try {
        const currentUser = await getMe(token)
        if (!cancelled) setUser(currentUser)
      } catch {
        localStorage.removeItem(TOKEN_KEY)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    restoreSession()

    return () => {
      cancelled = true
    }
  }, [])

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (mode === 'register' && password !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    setBusy(true)

    try {
      const result =
        mode === 'register'
          ? await register(username.trim(), password)
          : await login(username.trim(), password)

      localStorage.setItem(TOKEN_KEY, result.access_token)
      setUser(result.user)
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось выполнить запрос')
    } finally {
      setBusy(false)
    }
  }

  const handleLogout = async () => {
    const token = localStorage.getItem(TOKEN_KEY)

    try {
      if (token) await logout(token)
    } catch {
      // Локальный выход выполняется даже при недоступности сервера.
    }

    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setUsername('')
    setPassword('')
    setConfirmPassword('')
    setError('')
  }

  const copyId = async () => {
    if (!user) return

    try {
      await navigator.clipboard.writeText(user.helper_id)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center text-muted-foreground">
        Загрузка аккаунта...
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col gap-8">
        <PageTitle
          title="Профиль и вход"
          subtitle="Войди в свой аккаунт Helper Player или создай новый."
        />

        <div className="flex max-w-xl flex-col gap-6 rounded-2xl border border-border bg-surface-2/60 p-6">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface-3 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
              }}
              className={`rounded-lg px-4 py-3 font-display text-sm font-bold transition-colors ${
                mode === 'login' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              ВХОД
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('register')
                setError('')
              }}
              className={`rounded-lg px-4 py-3 font-display text-sm font-bold transition-colors ${
                mode === 'register' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              РЕГИСТРАЦИЯ
            </button>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <SectionLabel>НИКНЕЙМ</SectionLabel>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Твой никнейм"
                minLength={3}
                maxLength={24}
                required
                autoComplete="username"
                className="w-full rounded-xl border border-border bg-surface-3 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <SectionLabel>ПАРОЛЬ</SectionLabel>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Минимум 8 символов"
                minLength={mode === 'register' ? 8 : 1}
                maxLength={128}
                required
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                className="w-full rounded-xl border border-border bg-surface-3 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            {mode === 'register' ? (
              <div className="flex flex-col gap-2">
                <SectionLabel>ПОВТОРИТЕ ПАРОЛЬ</SectionLabel>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Повторите пароль"
                  minLength={8}
                  maxLength={128}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-border bg-surface-3 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
            ) : null}

            {error ? (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="rounded-xl bg-primary px-5 py-4 font-display text-sm font-extrabold tracking-wider text-primary-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? 'ПОДОЖДИТЕ...' : mode === 'login' ? 'ВОЙТИ В АККАУНТ' : 'СОЗДАТЬ АККАУНТ'}
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            {mode === 'login'
              ? 'Ещё нет аккаунта? Выбери вкладку регистрации.'
              : 'Уже зарегистрирован? Переключись на вкладку входа.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Профиль и вход" subtitle="Управление твоим аккаунтом Helper Player." />

      <div className="flex flex-col gap-3">
        <SectionLabel>АККАУНТ</SectionLabel>

        <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface-2/60 px-5 py-5">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <UserRound className="size-6" />
          </span>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="font-display text-xl font-extrabold text-foreground">
              {user.username}
            </span>
            <span className="text-sm text-muted-foreground">
              {user.vk_verified ? 'VK подтверждён' : 'VK не привязан'}
            </span>
          </div>

          <span className="flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-bold text-green-400">
            <Check className="size-4" />
            В СЕТИ
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <SectionLabel>HELPER ID</SectionLabel>

        <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface-3 px-5 py-4">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-black text-primary-foreground">
            ID
          </span>

          <span className="font-display text-2xl font-extrabold tracking-wider text-foreground">
            {user.helper_id}
          </span>

          <button
            type="button"
            onClick={copyId}
            aria-label="Скопировать HELPER ID"
            className="ml-auto flex size-10 items-center justify-center rounded-xl text-foreground/80 transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            {copied ? <Check className="size-5 text-green-400" /> : <Copy className="size-5" />}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <SectionLabel>БЕЗОПАСНОСТЬ</SectionLabel>

        <div className="flex items-center gap-4 rounded-2xl bg-surface-2/60 px-5 py-4">
          <ShieldCheck className="size-6 text-primary" />
          <div className="flex flex-1 flex-col">
            <span className="font-display font-bold text-foreground">Защита аккаунта</span>
            <span className="text-sm text-muted-foreground">
              Пароль защищён алгоритмом Argon2
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <ActionButton variant="ghost" onClick={handleLogout}>
          <LogOut className="size-4" />
          Выйти из аккаунта
        </ActionButton>

        <ActionButton
          onClick={() =>
            command('account:link', 'Привязка VK', { provider: 'vk' })
          }
        >
          Привязать VK
        </ActionButton>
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
