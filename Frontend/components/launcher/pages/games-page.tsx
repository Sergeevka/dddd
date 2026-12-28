
'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { FolderOpen, Play, ShieldCheck, LockKeyhole } from 'lucide-react'
import { cn } from '@/lib/utils'
import { carouselItems, libraryGames } from '@/lib/data'
import { useLauncher } from '../launcher-context'
import { useProductAccess } from '@/lib/use-product-access'
import {
  ActionButton,
  Panel,
  SectionLabel,
  StatusIndicator,
} from '../primitives'

export function GamesPage() {
  const { selectedGameId, setSelectedGameId, command, navigate } = useLauncher()

  const {
    loading,
    error,
    hasAccess,
  } = useProductAccess()

  const productId = selectedGameId === 'hud' ? 'hud' : 'gos'
  const allowed = hasAccess(productId)

  useEffect(() => {
    if (!loading && (error || !allowed)) {
      navigate('home')
    }
  }, [loading, error, allowed, navigate])

  const products = [
    { id: 'gos', title: 'GOS', subtitle: 'RADMIR RP', image: '/games/radmir.png' },
    { id: 'hud', title: 'HUD', subtitle: 'HASSLE ONLINE', image: '/games/hassle.png' },
  ]

  function selectProduct(id: 'gos' | 'hud') {
    if (loading) return

    if (!hasAccess(id)) {
      navigate('home')
      return
    }

    setSelectedGameId(id)
  }

  if (loading || error || !allowed) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <LockKeyhole className="size-7" />
          </span>

          <h2 className="font-display text-xl font-bold text-foreground">
            {loading ? 'Проверяем доступ...' : 'Доступ к сборке ограничен'}
          </h2>

          <p className="max-w-sm text-sm text-muted-foreground">
            {loading
              ? 'Пожалуйста, подожди.'
              : 'Для открытия сборки необходимо приобрести продукт или активировать пробный период.'}
          </p>

          {!loading && (
            <button
              type="button"
              onClick={() => navigate('home')}
              className="mt-2 rounded-xl bg-primary px-6 py-3 font-display text-sm font-bold text-primary-foreground transition hover:brightness-110"
            >
              НА ГЛАВНУЮ
            </button>
          )}
        </div>
      </div>
    )
  }

  const libraryId = productId === 'gos' ? 'radmir' : 'hassle'

  const game =
    libraryGames.find((item) => item.id === libraryId) ?? libraryGames[0]

  const product = carouselItems.find(
    (item) => item.id === productId,
  )

  const features = product?.features ?? []

  return (
    <div className="flex min-h-0 flex-1 gap-6 px-8 pt-8 pb-6">
      <Panel className="flex w-72 shrink-0 flex-col gap-2 p-4">
        <div className="px-3 pt-2 pb-3">
          <SectionLabel>Мои сборки</SectionLabel>
        </div>

        {products.map((item) => {
          const active = item.id === productId

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectProduct(item.id as 'gos' | 'hud')}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'flex items-center gap-4 rounded-2xl p-2.5 text-left transition-colors',
                active
                  ? 'bg-primary/12 text-primary'
                  : 'text-foreground/80 hover:bg-surface-2/70',
              )}
            >
              <span className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>

              <span className="flex flex-col">
                <span className="font-display font-bold">{item.title}</span>
                <span className="text-xs text-muted-foreground">
                  {item.subtitle}
                </span>
              </span>
            </button>
          )
        })}
      </Panel>

      <Panel
        key={productId}
        className="page-in flex min-h-0 flex-1 gap-10 overflow-hidden p-8"
      >
        <div className="relative aspect-[3/4] h-full max-h-[560px] shrink-0 overflow-hidden rounded-[1.4rem] ring-[3px] ring-primary shadow-[0_0_60px_-14px_var(--primary)]">
          <Image
            src={product?.image ?? game.image}
            alt={`Обложка ${product?.title ?? game.title}`}
            fill
            sizes="420px"
            className="object-cover"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-surface-3 via-transparent to-transparent"
          />
        </div>

        <div className="thin-scroll flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto pr-2">
          <div className="flex flex-col gap-1">
            <SectionLabel>{product?.category ?? game.category}</SectionLabel>

            <h1 className="font-display text-5xl font-black tracking-tight text-foreground">
              {product?.title ?? game.title}
            </h1>

            <p className="mt-2 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/75">
              {product?.description ?? game.description}
            </p>
          </div>

          <StatusIndicator
            tone={!game.installed ? 'muted' : game.updateAvailable ? 'accent' : 'success'}
            label={
              !game.installed
                ? 'НЕ УСТАНОВЛЕНО'
                : game.updateAvailable
                  ? 'ЕСТЬ ОБНОВЛЕНИЕ'
                  : 'ГОТОВ К ЗАПУСКУ'
            }
          />

          <dl className="grid max-w-2xl grid-cols-3 gap-3">
            {[
              ['Проект', game.category],
              ['Версия', game.version],
              ['Размер', game.size],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-surface-2/70 p-4">
                <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1 font-display font-bold text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          {features.length > 0 && (
            <div className="flex flex-col gap-3">
              <SectionLabel>Возможности сборки</SectionLabel>

              <ul className="flex flex-col gap-2.5">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-foreground/85"
                  >
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-primary"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-auto flex items-center gap-3 pt-4">
            <ActionButton
              size="lg"
              disabled={!game.installed}
              onClick={() =>
                command('game:launch', `Запуск ${product?.title ?? game.title}`, {
                  gameId: game.id,
                  productId,
                })
              }
            >
              <Play className="size-4 fill-current" />
              {game.installed ? 'Открыть сборку' : 'Скоро'}
            </ActionButton>

            <ActionButton
              variant="ghost"
              size="lg"
              disabled={!game.installed}
              onClick={() =>
                command('game:verify', `Проверка файлов ${game.title}`, {
                  gameId: game.id,
                })
              }
            >
              <ShieldCheck className="size-4" />
              Проверить
            </ActionButton>

            <ActionButton
              variant="ghost"
              size="lg"
              disabled={!game.installed}
              onClick={() =>
                command('game:open-folder', `Папка ${game.title}`, {
                  gameId: game.id,
                })
              }
            >
              <FolderOpen className="size-4" />
              Папка
            </ActionButton>
          </div>
        </div>
      </Panel>
    </div>
  )
}
