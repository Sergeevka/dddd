
/*
  Основные данные Helper Player.
  Изображения находятся в папке public/games.
*/

export type Page =
  | 'home'
  | 'library'
  | 'games'
  | 'tools'
  | 'binder'
  | 'notifications'
  | 'account'
  | 'settings'
  
export type StatusTone = 'success' | 'accent' | 'muted'

export interface CarouselItem {
  id: string
  title: string
  category: string
  description: string
  summary: string
  image: string
  price: string
  trial: string
  requiresPurchase: boolean
  status: {
    label: string
    tone: StatusTone
  }
  action:
    | { label: string; kind: 'launch' }
    | { label: string; kind: 'navigate'; target: Page }
  features: string[]
}

export const carouselItems: CarouselItem[] = [
  {
    id: 'gos',
    title: 'GOS',
    category: 'GAME BUILD',
    description: 'Игровая сборка GOS.',
    summary:
      'Игровая сборка с дополнительными возможностями и инструментами для комфортной игры.',
    image: '/games/radmir.png',
    price: '259 ₽',
    trial: '24 часа бесплатно',
    requiresPurchase: true,
    status: {
      label: 'ТРЕБУЕТ ДОСТУПА',
      tone: 'accent',
    },
    action: {
      label: 'ОТКРЫТЬ',
      kind: 'navigate',
      target: 'games',
    },
    features: [
      'Дополнительные игровые функции',
      'Удобное управление сборкой',
      'Настройки и инструменты',
    ],
  },
  {
    id: 'hud',
    title: 'HUD',
    category: 'GAME BUILD',
    description: 'Игровая сборка HUD.',
    summary:
      'Набор игровых улучшений и инструментов интерфейса, собранных в одном месте.',
    image: '/games/hassle.png',
    price: '99 ₽',
    trial: '24 часа бесплатно',
    requiresPurchase: true,
    status: {
      label: 'ТРЕБУЕТ ДОСТУПА',
      tone: 'accent',
    },
    action: {
      label: 'ОТКРЫТЬ',
      kind: 'navigate',
      target: 'games',
    },
    features: [
      'Настройка игрового интерфейса',
      'Полезные игровые функции',
      'Управление параметрами сборки',
    ],
  },
  {
    id: 'binder',
    title: 'BINDER',
    category: 'FREE TOOL',
    description: 'Создавай собственные бинды.',
    summary:
      'Создавай команды, назначай их на отдельные клавиши или сочетания клавиш и используй прямо во время игры.',
    image: '/games/binder.png',
    price: 'БЕСПЛАТНО',
    trial: '',
    requiresPurchase: false,
    status: {
      label: 'БЕСПЛАТНО',
      tone: 'success',
    },
    action: {
      label: 'ОТКРЫТЬ БИНДЕР',
      kind: 'navigate',
      target: 'library',
    },
    features: [
      'Создание собственных биндов',
      'Назначение клавиш и сочетаний',
      'До 10 биндов бесплатно',
    ],
  },
  {
    id: 'ai-helper',
    title: 'AI HELPER',
    category: 'AI ASSISTANT',
    description: 'ИИ-помощник для игровых задач.',
    summary:
      'Умный помощник для ответов на вопросы, игровых подсказок и повседневных задач.',
    image: '/games/tools.png',
    price: '250 ₽ / месяц',
    trial: '24 часа бесплатно',
    requiresPurchase: true,
    status: {
      label: 'ТРЕБУЕТ ДОСТУПА',
      tone: 'accent',
    },
    action: {
      label: 'ОТКРЫТЬ',
      kind: 'navigate',
      target: 'tools',
    },
    features: [
      'Ответы на игровые вопросы',
      'Полезные подсказки',
      'ИИ-чат внутри Helper Player',
    ],
  },
]

export interface LibraryGame {
  id: string
  title: string
  category: string
  image: string
  engine: string
  version: string
  size: string
  installed: boolean
  updateAvailable: boolean
  lastPlayed: string | null
  description: string
}

export const libraryGames: LibraryGame[] = [
  {
    id: 'radmir',
    title: 'GOS',
    category: 'GAME BUILD',
    image: '/games/radmir.png',
    engine: 'HELPER Core',
    version: '1.0.0',
    size: '—',
    installed: false,
    updateAvailable: false,
    lastPlayed: null,
    description:
      'Игровая сборка GOS с дополнительными функциями и инструментами.',
  },
  {
    id: 'hassle',
    title: 'HUD',
    category: 'GAME BUILD',
    image: '/games/hassle.png',
    engine: 'HELPER Core',
    version: '1.0.0',
    size: '—',
    installed: false,
    updateAvailable: false,
    lastPlayed: null,
    description:
      'Игровая сборка HUD с дополнительными возможностями интерфейса.',
  },
  {
    id: 'binder',
    title: 'BINDER',
    category: 'FREE TOOL',
    image: '/games/binder.png',
    engine: 'HELPER Core',
    version: '1.0.0',
    size: '—',
    installed: true,
    updateAvailable: false,
    lastPlayed: null,
    description:
      'Бесплатный инструмент для создания биндов и назначения клавиш.',
  },
]

export interface Tool {
  id: string
  name: string
  description: string
  hotkey: string
  icon: 'gauge' | 'crosshair' | 'camera' | 'keyboard' | 'mic' | 'message'
  enabledByDefault: boolean
}

export const tools: Tool[] = []

export interface Notification {
  id: string
  title: string
  text: string
  time: string
  unread: boolean
}

export const initialNotifications: Notification[] = []

export const account = {
  name: 'Пользователь',
  provider: 'Не подключено',
  avatar: '/avatar.png',
  helperId: '—',
  links: [
    {
      id: 'vk',
      name: 'ВКОНТАКТЕ',
      value: null as string | null,
      linked: false,
    },
    {
      id: 'telegram',
      name: 'TELEGRAM',
      value: null as string | null,
      linked: false,
    },
    {
      id: 'discord',
      name: 'DISCORD',
      value: null as string | null,
      linked: false,
    },
  ],
  activity: [] as {
    game: string
    date: string
    duration: string
  }[],
}

export const APP_VERSION = 'V1.0.0'
