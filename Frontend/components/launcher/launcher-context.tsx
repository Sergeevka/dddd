'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { initialNotifications, type Notification, type Page } from '@/lib/data'
import { sendToHost, type HostMessageType } from '@/lib/bridge'
import { defaultSettings, type LauncherSettings } from '@/lib/settings'

interface Toast {
  id: number
  text: string
  delivered: boolean
}

interface LauncherContextValue {
  page: Page
  navigate: (page: Page) => void
  selectedGameId: string
  setSelectedGameId: (id: string) => void
  settings: LauncherSettings
  updateSettings: (patch: Partial<LauncherSettings>) => void
  notifications: Notification[]
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>
  unreadCount: number
  toast: Toast | null
  dismissToast: () => void
  /** Sends a command to the C# host and shows feedback to the user. */
  command: (type: HostMessageType, label: string, payload?: unknown) => void
}

const LauncherContext = createContext<LauncherContextValue | null>(null)

export function LauncherProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<Page>('home')
  const [selectedGameId, setSelectedGameId] = useState('radmir')
  const [settings, setSettings] = useState<LauncherSettings>(defaultSettings)
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [toast, setToast] = useState<Toast | null>(null)

  const command = useCallback((type: HostMessageType, label: string, payload?: unknown) => {
    const delivered = sendToHost(type, payload)
    setToast({ id: Date.now(), text: label, delivered })
  }, [])

  const updateSettings = useCallback((patch: Partial<LauncherSettings>) => {
    setSettings((current) => {
      const next = { ...current, ...patch }
      sendToHost('settings:update', next)
      return next
    })
  }, [])

  const value = useMemo<LauncherContextValue>(
    () => ({
      page,
      navigate: setPage,
      selectedGameId,
      setSelectedGameId,
      settings,
      updateSettings,
      notifications,
      setNotifications,
      unreadCount: notifications.filter((n) => n.unread).length,
      toast,
      dismissToast: () => setToast(null),
      command,
    }),
    [page, selectedGameId, settings, updateSettings, notifications, toast, command],
  )

  return <LauncherContext.Provider value={value}>{children}</LauncherContext.Provider>
}

export function useLauncher() {
  const ctx = useContext(LauncherContext)
  if (!ctx) throw new Error('useLauncher must be used inside LauncherProvider')
  return ctx
}
