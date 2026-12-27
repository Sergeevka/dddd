import type { Page } from './data'

export interface LauncherTheme {
  id: string
  name: string
  background: string
  accent: string
}

export const themes: LauncherTheme[] = [
  { id: 'cyberpunk', name: 'Cyberpunk', background: '#08080d', accent: '#ff007a' },
  { id: 'crimson', name: 'Crimson', background: '#0c0809', accent: '#e5263b' },
  { id: 'ocean', name: 'Ocean', background: '#060912', accent: '#2f8bff' },
  { id: 'teal', name: 'Teal', background: '#060d0e', accent: '#11c5d9' },
  { id: 'violet', name: 'Violet', background: '#0a0810', accent: '#9b7bff' },
  { id: 'forest', name: 'Forest', background: '#070b08', accent: '#1fbf6a' },
  { id: 'amber', name: 'Amber', background: '#0d0a07', accent: '#ff8a2f' },
  { id: 'gold', name: 'Gold', background: '#0c0a06', accent: '#d9a62e' },
  { id: 'rose', name: 'Rose', background: '#0d0809', accent: '#f2789c' },
  { id: 'mono', name: 'Mono', background: '#09090a', accent: '#c9c9d1' },
]

export type Language = 'ru' | 'ua' | 'en'
export type Scale = 100 | 125 | 150
export type StartupPage = 'home' | 'last' | 'library'

export interface LauncherSettings {
  themeId: string
  language: Language
  scale: Scale
  startupPage: StartupPage
  autostart: boolean
  minimizeToTray: boolean
  animations: boolean
  notificationSounds: boolean
}

export const defaultSettings: LauncherSettings = {
  themeId: 'cyberpunk',
  language: 'ru',
  scale: 100,
  startupPage: 'last',
  autostart: false,
  minimizeToTray: true,
  animations: true,
  notificationSounds: true,
}

export const navLabels: Record<Language, Record<Exclude<Page, 'settings'>, string>> = {
  ru: {
    home: 'ГЛАВНАЯ',
    library: 'БИБЛИОТЕКА',
    games: 'ИГРЫ',
    tools: 'ИНСТРУМЕНТЫ',
    notifications: 'УВЕДОМЛЕНИЯ',
    account: 'АККАУНТ',
  },
  ua: {
    home: 'ГОЛОВНА',
    library: 'БІБЛІОТЕКА',
    games: 'ІГРИ',
    tools: 'ІНСТРУМЕНТИ',
    notifications: 'СПОВІЩЕННЯ',
    account: 'АКАУНТ',
  },
  en: {
    home: 'HOME',
    library: 'LIBRARY',
    games: 'GAMES',
    tools: 'TOOLS',
    notifications: 'NOTIFICATIONS',
    account: 'ACCOUNT',
  },
}
