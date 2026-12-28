
'use client'

import { useEffect, useState } from 'react'
import {
  Check,
  ChevronRight,
  Keyboard,
  LockKeyhole,
  Plus,
  Trash2,
  X,
  Clock,
} from 'lucide-react'
import { carouselItems, type CarouselItem } from '@/lib/data'
import { useProductAccess } from '@/lib/use-product-access'
import { GameCarousel } from '../game-carousel'
import { GameInformationPanel } from '../game-information-panel'
import { useLauncher } from '../launcher-context'

type Bind = {
  id: number
  command: string
  hotkey: string
}

type PaidProductId = 'gos' | 'hud' | 'ai-helper'

export function HomePage() {
  const { navigate, command, selectedGameId, setSelectedGameId } = useLauncher()

  const {
    loading: accessLoading,
    error: accessError,
    hasAccess,
    getAccess,
    activateTrial,
  } = useProductAccess()

  const [selected, setSelected] = useState(() =>
    Math.max(0, carouselItems.findIndex((item) => item.id === selectedGameId)),
  )

  const [purchaseItem, setPurchaseItem] = useState<CarouselItem | null>(null)
  const [binderOpen, setBinderOpen] = useState(false)
  const [trialLoading, setTrialLoading] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const [binds, setBinds] = useState<Bind[]>([])
  const [recordingId, setRecordingId] = useState<number | null>(null)

  const item = carouselItems[selected]

  const select = (index: number) => {
    setSelected(index)
    const id = carouselItems[index].id

    if (id === 'gos' || id === 'hud') {
      setSelectedGameId(id)
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement

      if (target.closest('input, textarea, [contenteditable="true"]')) return

      if (event.key === 'Escape') {
        setPurchaseItem(null)
        setBinderOpen(false)
        setRecordingId(null)
        return
      }

      if (purchaseItem || binderOpen) return

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setSelected((current) => {
          const next = (current - 1 + carouselItems.length) % carouselItems.length
          const id = carouselItems[next].id
          if (id === 'gos' || id === 'hud') setSelectedGameId(id)
          return next
        })
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setSelected((current) => {
          const next = (current + 1) % carouselItems.length
          const id = carouselItems[next].id
          if (id === 'gos' || id === 'hud') setSelectedGameId(id)
          return next
        })
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [purchaseItem, binderOpen, setSelectedGameId])

  useEffect(() => {
    if (recordingId === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      event.preventDefault()
      event.stopPropagation()

      if (['Control', 'Shift', 'Alt', 'Meta'].includes(event.key)) return

      const parts: string[] = []

      if (event.ctrlKey) parts.push('Ctrl')
      if (event.altKey) parts.push('Alt')
      if (event.shiftKey) parts.push('Shift')
      if (event.metaKey) parts.push('Win')

      const key = event.key.length === 1
        ? event.key.toUpperCase()
        : event.key

      parts.push(key)

      const hotkey = parts.join(' + ')

      setBinds((current) =>
        current.map((bind) =>
          bind.id === recordingId ? { ...bind, hotkey } : bind,
        ),
      )

      setRecordingId(null)
    }

    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [recordingId])

  const openProduct = (target: CarouselItem) => {
    if (target.id === 'binder') {
      setBinderOpen(true)
      return
    }

    if (accessLoading) return

    if (
      target.id === 'gos' ||
      target.id === 'hud' ||
      target.id === 'ai-helper'
    ) {
      if (!hasAccess(target.id)) {
        setActionError(null)
        setPurchaseItem(target)
        return
      }
    }

    if (target.id === 'gos' || target.id === 'hud') {
      setSelectedGameId(target.id)
      navigate('games')
      return
    }

    if (target.id === 'ai-helper') {
      navigate('tools')
    }
  }

  const handleTrial = async () => {
    if (!purchaseItem) return

    const productId = purchaseItem.id as PaidProductId

    setTrialLoading(true)
    setActionError(null)

    try {
      await activateTrial(productId)
      setPurchaseItem(null)

      if (productId === 'gos' || productId === 'hud') {
        setSelectedGameId(productId)
        navigate('games')
      } else {
        navigate('tools')
      }
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'Не удалось активировать пробный период',
      )
    } finally {
      setTrialLoading(false)
    }
  }

  const addBind = () => {
    if (binds.length >= 10) return

    setBinds((current) => [
      ...current,
      {
        id: Date.now(),
        command: '',
        hotkey: '',
      },
    ])
  }

  const updateBind = (id: number, patch: Partial<Bind>) => {
    setBinds((current) =>
      current.map((bind) =>
        bind.id === id ? { ...bind, ...patch } : bind,
      ),
    )
  }

  const removeBind = (id: number) => {
    setBinds((current) => current.filter((bind) => bind.id !== id))
    if (recordingId === id) setRecordingId(null)
  }

  const runAction = () => {
    openProduct(item)
  }

  const purchaseAccess = purchaseItem
    ? getAccess(purchaseItem.id as PaidProductId)
    : undefined

  const trialAvailable = purchaseAccess?.trial_available === true

  return (
    <div className="relative flex min-h-0 flex-1 flex-col pt-8 pb-6">
      <GameCarousel
        items={carouselItems}
        selected={selected}
        onSelect={select}
        onDetails={openProduct}
      />

      <GameInformationPanel
        item={item}
        onAction={runAction}
      />

      {purchaseItem && (
        <div className="app-no-drag absolute inset-0 z-[100] flex items-center justify-center bg-background/75 p-6 backdrop-blur-md">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="purchase-title"
            className="relative w-full max-w-lg rounded-3xl border border-border bg-surface p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => {
                setPurchaseItem(null)
                setActionError(null)
              }}
              aria-label="Закрыть"
              className="absolute right-5 top-5 rounded-xl p-2 text-muted-foreground transition hover:bg-surface-2 hover:text-foreground"
            >
              <X className="size-5" />
            </button>

            <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <LockKeyhole className="size-7" />
            </div>

            <p className="font-display text-xs font-bold tracking-[0.2em] text-primary">
              HELPER PLAYER · ДОСТУП
            </p>

            <h2
              id="purchase-title"
              className="mt-2 font-display text-3xl font-black text-foreground"
            >
              {purchaseItem.title}
            </h2>

            <p className="mt-3 leading-relaxed text-muted-foreground">
              {purchaseItem.summary}
            </p>

            <div className="mt-6 rounded-2xl bg-surface-2 p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">
                  Стоимость
                </span>
                <span className="font-display text-2xl font-black text-foreground">
                  {purchaseItem.price}
                </span>
              </div>

              {purchaseItem.trial && (
                <div className="mt-3 flex items-center gap-2 text-sm text-success">
                  <Check className="size-4" />
                  {purchaseItem.trial}
                </div>
              )}
            </div>

            {accessLoading && (
              <p className="mt-5 text-sm text-muted-foreground">
                Проверяем доступ...
              </p>
            )}

            {!accessLoading && trialAvailable && (
              <div className="mt-5 rounded-xl border border-success/20 bg-success/5 p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-success">
                  <Clock className="size-4" />
                  Бесплатный пробный период
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Попробуй продукт бесплатно в течение 24 часов.
                </p>
              </div>
            )}

            {!accessLoading && accessError && (
              <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                {accessError}
              </p>
            )}

            {actionError && (
              <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                {actionError}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3">
              {!accessLoading && trialAvailable && (
                <button
                  type="button"
                  disabled={trialLoading}
                  onClick={handleTrial}
                  className="flex h-14 items-center justify-center gap-2 rounded-xl bg-success px-6 font-display font-bold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                >
                  {trialLoading ? 'АКТИВАЦИЯ...' : 'ПОПРОБОВАТЬ БЕСПЛАТНО'}
                  <ChevronRight className="size-5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  command(
                    'purchase:open',
                    `Переход к покупке ${purchaseItem.title}`,
                    { productId: purchaseItem.id },
                  )
                }}
                className="flex h-14 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display font-bold text-primary-foreground transition hover:brightness-110"
              >
                ПЕРЕЙТИ К ПОКУПКЕ
                <ChevronRight className="size-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setPurchaseItem(null)
                  setActionError(null)
                }}
                className="h-12 rounded-xl bg-surface-2 font-display text-sm font-bold text-muted-foreground transition hover:text-foreground"
              >
                ПОЗЖЕ
              </button>
            </div>
          </section>
        </div>
      )}

      {binderOpen && (
        <div className="app-no-drag absolute inset-0 z-[100] flex items-center justify-center bg-background/80 p-6 backdrop-blur-md">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="binder-title"
            className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-border px-7 py-5">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Keyboard className="size-6" />
                </div>

                <div>
                  <h2
                    id="binder-title"
                    className="font-display text-2xl font-black text-foreground"
                  >
                    BINDER
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Бесплатный инструмент · {binds.length}/10 биндов
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBinderOpen(false)
                  setRecordingId(null)
                }}
                aria-label="Закрыть Binder"
                className="rounded-xl p-2 text-muted-foreground transition hover:bg-surface-2 hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </header>

            <div className="thin-scroll min-h-0 flex-1 overflow-y-auto p-7">
              <div className="mb-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Мои бинды
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Введи команду или текст, затем назначь клавишу либо сочетание клавиш.
                </p>
              </div>

              {binds.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-12 text-center">
                  <Keyboard className="size-10 text-muted-foreground" />
                  <p className="mt-4 font-display font-bold text-foreground">
                    Пока нет биндов
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Добавь первый бинд, чтобы настроить горячую клавишу.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {binds.map((bind, index) => (
                    <div
                      key={bind.id}
                      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-2/50 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-foreground">
                          БИНД #{index + 1}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeBind(bind.id)}
                          aria-label="Удалить бинд"
                          className="rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <label className="flex flex-col gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Команда или текст
                        <input
                          value={bind.command}
                          onChange={(event) =>
                            updateBind(bind.id, { command: event.target.value })
                          }
                          placeholder="Например: /me достал документы"
                          className="h-11 rounded-xl border border-border bg-surface px-4 text-sm font-normal normal-case tracking-normal text-foreground outline-none transition focus:border-primary"
                        />
                      </label>

                      <div className="flex items-center gap-3">
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Клавиша
                          </span>
                          <div className="flex h-11 items-center rounded-xl border border-border bg-surface px-4 font-mono text-sm text-foreground">
                            {recordingId === bind.id
                              ? 'Нажми клавишу...'
                              : bind.hotkey || 'Не назначена'}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setRecordingId(
                              recordingId === bind.id ? null : bind.id,
                            )
                          }
                          className="mt-5 h-11 shrink-0 rounded-xl bg-primary/15 px-4 font-display text-xs font-bold text-primary transition hover:bg-primary/25"
                        >
                          {recordingId === bind.id ? 'ОТМЕНА' : 'НАЗНАЧИТЬ'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                disabled={binds.length >= 10}
                onClick={addBind}
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/50 font-display text-sm font-bold text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="size-4" />
                ДОБАВИТЬ БИНД
              </button>
            </div>

            <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-border px-7 py-5">
              <p className="text-xs text-muted-foreground">
                Сохранение и выполнение в игре подключим отдельно.
              </p>

              <button
                type="button"
                onClick={() => {
                  command(
                    'binder:save',
                    'Сохранение настроек Binder',
                    { binds },
                  )
                  setBinderOpen(false)
                }}
                className="h-11 rounded-xl bg-primary px-6 font-display text-sm font-bold text-primary-foreground transition hover:brightness-110"
              >
                СОХРАНИТЬ
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  )
}
