'use client'

import { cn } from '@/lib/utils'
import { themes } from '@/lib/settings'
import { Footer } from './footer'
import { LauncherProvider, useLauncher } from './launcher-context'
import { AccountPage } from './pages/account-page'
import { GamesPage } from './pages/games-page'
import { HomePage } from './pages/home-page'
import { LibraryPage } from './pages/library-page'
import { NotificationsPage } from './pages/notifications-page'
import { SettingsPage } from './pages/settings-page'
import { ToolsPage } from './pages/tools-page'
import { TopNavigation } from './top-navigation'

export function LauncherApp() {
  return (
    <LauncherProvider>
      <LauncherWindow />
    </LauncherProvider>
  )
}

function LauncherWindow() {
  const { page, settings } = useLauncher()
  const theme = themes.find((t) => t.id === settings.themeId) ?? themes[0]

  return (
    <div className="h-dvh w-full p-1.5">
      <div
        className={cn(
          'launcher-frame launcher-backdrop flex h-full w-full flex-col overflow-hidden text-foreground',
          !settings.animations && 'no-motion',
        )}
        style={
          {
            '--primary': theme.accent,
            '--background': theme.background,
            zoom: settings.scale / 100,
          } as React.CSSProperties
        }
      >
        <TopNavigation />
        <main key={page} className="page-in flex min-h-0 flex-1 flex-col">
          {page === 'home' ? <HomePage /> : null}
          {page === 'library' ? <LibraryPage /> : null}
          {page === 'games' ? <GamesPage /> : null}
          {page === 'tools' ? <ToolsPage /> : null}
          {page === 'notifications' ? <NotificationsPage /> : null}
          {page === 'account' ? <AccountPage /> : null}
          {page === 'settings' ? <SettingsPage /> : null}
        </main>
        <Footer />
      </div>
    </div>
  )
}
