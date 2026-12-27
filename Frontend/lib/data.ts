/*
  All launcher content lives here. Replace artwork by changing `image`
  paths (files in /public/games) — components never hardcode images.
*/

export type Page =
  | 'home'
  | 'library'
  | 'games'
  | 'tools'
  | 'notifications'
  | 'account'
  | 'settings'

export type StatusTone = 'success' | 'accent' | 'muted'

export interface CarouselItem {
  id: string
  title: string
  category: string
  description: string
  image: string
  status: { label: string; tone: StatusTone }
  action:
    | { label: string; kind: 'launch' }
    | { label: string; kind: 'navigate'; target: Page }
  features: string[]
}

export const carouselItems: CarouselItem[] = [
  {
    id: 'radmir',
    title: 'RADMIR RP',
    category: 'ROLEPLAY / CRMP',
    description: 'Игровой проект RADMIR RP.',
    image: '/games/radmir.png',
    status: { label: 'ГОТОВ К ЗАПУСКУ', tone: 'success' },
    action: { label: 'ИГРАТЬ', kind: 'launch' },
    features: [
      'Быстрый запуск клиента',
      'Проверка целостности файлов',
      'Выбор сервера и профиля',
      'Оверлей HELPER в игре',
      'Автообновление сборки',
    ],
  },
  {
    id: 'hassle',
    title: 'HASSLE',
    category: 'OPEN WORLD',
    description: 'Игровой проект HASSLE на Unreal Engine 5.',
    image: '/games/hassle.png',
    status: { label: 'НЕ ПРОВЕРЕН', tone: 'muted' },
    action: { label: 'ОТКРЫТЬ', kind: 'navigate', target: 'games' },
    features: [
      'Открытый мир на Unreal Engine 5',
      'Профили графики',
      'Проверка системных требований',
      'Управление модификациями',
    ],
  },
  {
    id: 'binder',
    title: 'BINDER',
    category: 'TOOLS',
    description: 'Инструменты и дополнительные возможности.',
    image: '/games/binder.png',
    status: { label: 'СКОРО', tone: 'accent' },
    action: { label: 'ОТКРЫТЬ', kind: 'navigate', target: 'tools' },
    features: [
      'Бинды на клавиши и сочетания',
      'Автозамена текста в чате',
      'Профили для разных серверов',
      'Импорт и экспорт настроек',
    ],
  },
  {
    id: 'game-tools',
    title: 'GAME TOOLS',
    category: 'UTILITIES',
    description: 'Оверлей, счётчик кадров, прицел и запись экрана в одном месте.',
    image: '/games/tools.png',
    status: { label: 'ДОСТУПНО', tone: 'success' },
    action: { label: 'ОТКРЫТЬ', kind: 'navigate', target: 'tools' },
    features: [
      'Счётчик FPS и нагрузки',
      'Кастомный прицел',
      'Запись видео и скриншоты',
      'Горячие клавиши оверлея',
    ],
  },
  {
    id: 'settings',
    title: 'SETTINGS',
    category: 'HELPER PLAYER',
    description: 'Тема оформления, язык, масштаб и поведение лаунчера.',
    image: '/games/settings.png',
    status: { label: 'НАСТРОЙКИ', tone: 'muted' },
    action: { label: 'ОТКРЫТЬ', kind: 'navigate', target: 'settings' },
    features: [
      'Цветовые темы',
      'Язык интерфейса',
      'Масштаб лаунчера',
      'Автозапуск с Windows',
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
    title: 'RADMIR RP',
    category: 'ROLEPLAY / CRMP',
    image: '/games/radmir.png',
    engine: 'RenderWare / CRMP',
    version: '6.4.2',
    size: '4,8 ГБ',
    installed: true,
    updateAvailable: false,
    lastPlayed: 'Сегодня, 12:40',
    description:
      'Ролевой проект в провинциальной России: работа, бизнес, фракции и живое сообщество игроков.',
  },
  {
    id: 'hassle',
    title: 'HASSLE',
    category: 'OPEN WORLD',
    image: '/games/hassle.png',
    engine: 'Unreal Engine 5',
    version: '0.9.1',
    size: '38,2 ГБ',
    installed: true,
    updateAvailable: true,
    lastPlayed: '24 декабря',
    description:
      'Открытый мир нового поколения на Unreal Engine 5 с детализированным городом и динамической погодой.',
  },
  {
    id: 'binder',
    title: 'BINDER',
    category: 'TOOLS',
    image: '/games/binder.png',
    engine: 'HELPER Core',
    version: '1.0.0',
    size: '120 МБ',
    installed: false,
    updateAvailable: false,
    lastPlayed: null,
    description: 'Бинды, автозамена и игровые профили для RP-серверов. Модуль готовится к выходу.',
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

export const tools: Tool[] = [
  {
    id: 'fps',
    name: 'Счётчик кадров',
    description: 'FPS, загрузка ГП и ЦП, задержка — поверх игры.',
    hotkey: 'Alt + F',
    icon: 'gauge',
    enabledByDefault: true,
  },
  {
    id: 'crosshair',
    name: 'Прицел',
    description: 'Собственный прицел с настройкой формы и цвета.',
    hotkey: 'Alt + C',
    icon: 'crosshair',
    enabledByDefault: false,
  },
  {
    id: 'capture',
    name: 'Запись и скриншоты',
    description: 'Запись последних 2 минут игры и мгновенные скриншоты.',
    hotkey: 'Alt + F10',
    icon: 'camera',
    enabledByDefault: true,
  },
  {
    id: 'binder',
    name: 'Биндер',
    description: 'До 10 биндов на клавиши, сочетания и автозамену.',
    hotkey: 'Alt + B',
    icon: 'keyboard',
    enabledByDefault: false,
  },
  {
    id: 'voice',
    name: 'Голосовая активация',
    description: 'Push-to-talk поверх игры с индикатором микрофона.',
    hotkey: 'Caps Lock',
    icon: 'mic',
    enabledByDefault: false,
  },
  {
    id: 'chat',
    name: 'Блокнот и шаблоны',
    description: 'Быстрые заметки и шаблоны сообщений для чата.',
    hotkey: 'Alt + N',
    icon: 'message',
    enabledByDefault: true,
  },
]

export interface Notification {
  id: string
  title: string
  text: string
  time: string
  unread: boolean
}

export const initialNotifications: Notification[] = [
  {
    id: 'n1',
    title: 'Обновление HASSLE 0.9.1',
    text: 'Доступна новая сборка: исправления освещения и оптимизация загрузки города.',
    time: '10 минут назад',
    unread: true,
  },
  {
    id: 'n2',
    title: 'BINDER скоро',
    text: 'Модуль биндов выходит в ближайшем обновлении HELPER PLAYER.',
    time: '2 часа назад',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Вход в аккаунт',
    text: 'Выполнен вход с нового устройства. Если это были не вы — смените пароль.',
    time: 'Вчера, 21:14',
    unread: true,
  },
  {
    id: 'n4',
    title: 'RADMIR RP проверен',
    text: 'Целостность файлов подтверждена, игра готова к запуску.',
    time: '24 декабря',
    unread: false,
  },
  {
    id: 'n5',
    title: 'Добро пожаловать',
    text: 'Спасибо, что установили HELPER PLAYER. Настройте тему в разделе настроек.',
    time: '20 декабря',
    unread: false,
  },
]

export const account = {
  name: 'Иван Сергеевка',
  provider: 'ВКонтакте',
  avatar: '/avatar.png',
  helperId: '3784 8556',
  links: [
    { id: 'vk', name: 'ВКОНТАКТЕ', value: 'vk.com/id535903282', linked: true },
    { id: 'telegram', name: 'TELEGRAM', value: null, linked: false },
    { id: 'discord', name: 'DISCORD', value: null, linked: false },
  ],
  activity: [
    { game: 'RADMIR RP', date: 'Сегодня, 12:40', duration: '1 ч 25 мин' },
    { game: 'HASSLE', date: '24 декабря, 19:02', duration: '3 ч 10 мин' },
    { game: 'RADMIR RP', date: '23 декабря, 22:15', duration: '48 мин' },
    { game: 'RADMIR RP', date: '21 декабря, 18:30', duration: '2 ч 05 мин' },
  ],
}

export const APP_VERSION = 'V1.0.0'
