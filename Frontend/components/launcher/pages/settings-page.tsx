'use client'

import { cn } from '@/lib/utils'
import { themes, type Language, type Scale, type StartupPage } from '@/lib/settings'
import { AccountShell } from '../account-shell'
import { useLauncher } from '../launcher-context'
import { PageTitle, Segmented, Toggle } from '../primitives'

export function SettingsPage() {
  const { settings, updateSettings, navigate } = useLauncher()
  const currentTheme = themes.find((t) => t.id === settings.themeId) ?? themes[0]

  return (
    <AccountShell active="settings" onSelect={(section) => section !== 'settings' && navigate('account')}>
      <div className="page-in flex flex-col gap-9">
        <PageTitle title="Настройки" subtitle="Изменения применяются сразу." />

        <SettingRow title="Тема оформления" description={`Цветовая схема лаунчера · ${currentTheme.name}`} stacked>
          <div role="radiogroup" aria-label="Тема оформления" className="grid grid-cols-10 gap-3">
            {themes.map((theme) => {
              const active = theme.id === settings.themeId
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={theme.name}
                  title={theme.name}
                  onClick={() => updateSettings({ themeId: theme.id })}
                  className={cn(
                    'relative aspect-square rounded-2xl border-2 transition-all duration-200 hover:-translate-y-0.5',
                    active ? 'border-primary shadow-[0_0_24px_-8px_var(--primary)]' : 'border-border hover:border-foreground/20',
                  )}
                  style={{ backgroundColor: theme.background }}
                >
                  <span
                    aria-hidden
                    className="absolute right-2.5 bottom-2.5 size-3.5 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                </button>
              )
            })}
          </div>
        </SettingRow>

        <SettingRow title="Язык интерфейса" description="Названия игр и биндов не переводятся">
          <Segmented<Language>
            label="Язык интерфейса"
            value={settings.language}
            onChange={(language) => updateSettings({ language })}
            className="w-80"
            options={[
              { value: 'ru', label: 'RU' },
              { value: 'ua', label: 'UA' },
              { value: 'en', label: 'EN' },
            ]}
          />
        </SettingRow>

        <SettingRow title="Размер лаунчера" description="Масштаб всего интерфейса без потери пропорций">
          <Segmented<Scale>
            label="Размер лаунчера"
            value={settings.scale}
            onChange={(scale) => updateSettings({ scale })}
            className="w-80"
            options={[
              { value: 100, label: '100 %' },
              { value: 125, label: '125 %' },
              { value: 150, label: '150 %' },
            ]}
          />
        </SettingRow>

        <SettingRow title="При запуске открывать" description="Раздел, который откроется после старта лаунчера" stacked>
          <Segmented<StartupPage>
            label="При запуске открывать"
            value={settings.startupPage}
            onChange={(startupPage) => updateSettings({ startupPage })}
            options={[
              { value: 'home', label: 'Главная' },
              { value: 'last', label: 'Последнее' },
              { value: 'library', label: 'Библиотека' },
            ]}
          />
        </SettingRow>

        <SettingRow title="Автозапуск при старте Windows" description="Запускать лаунчер свёрнутым после входа в Windows">
          <Toggle label="Автозапуск" checked={settings.autostart} onChange={(autostart) => updateSettings({ autostart })} />
        </SettingRow>
        <SettingRow title="Сворачивать в трей" description="Кнопка закрытия оставляет лаунчер в области уведомлений">
          <Toggle
            label="Сворачивать в трей"
            checked={settings.minimizeToTray}
            onChange={(minimizeToTray) => updateSettings({ minimizeToTray })}
          />
        </SettingRow>
        <SettingRow title="Анимации интерфейса" description="Плавные переходы карусели и страниц">
          <Toggle label="Анимации" checked={settings.animations} onChange={(animations) => updateSettings({ animations })} />
        </SettingRow>
        <SettingRow title="Звуки уведомлений" description="Короткий сигнал при новых уведомлениях">
          <Toggle
            label="Звуки уведомлений"
            checked={settings.notificationSounds}
            onChange={(notificationSounds) => updateSettings({ notificationSounds })}
          />
        </SettingRow>
      </div>
    </AccountShell>
  )
}

function SettingRow({
  title,
  description,
  children,
  stacked,
}: {
  title: string
  description: string
  children: React.ReactNode
  stacked?: boolean
}) {
  return (
    <div className={cn('flex gap-5', stacked ? 'flex-col' : 'items-center justify-between')}>
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-xl font-extrabold text-foreground">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}
