
'use client'

import { useEffect, useState } from 'react'
import {
  Keyboard,
  Plus,
  Save,
  Trash2,
  Command,
  Info,
} from 'lucide-react'
import { Panel, PageTitle, SectionLabel, ActionButton } from '../primitives'
import { useLauncher } from '../launcher-context'

interface Bind {
  id: number
  name: string
  command: string
  hotkey: string
}

export function BinderPage() {
  const { command: hostCommand } = useLauncher()

  const [binds, setBinds] = useState<Bind[]>([])
  const [recordingId, setRecordingId] = useState<number | null>(null)
  const [nextId, setNextId] = useState(1)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (recordingId === null) return

    function handleKeyDown(event: KeyboardEvent) {
      event.preventDefault()
      event.stopPropagation()

      if (event.key === 'Escape') {
        setRecordingId(null)
        return
      }

      if (
        ['Control', 'Shift', 'Alt', 'Meta'].includes(event.key)
      ) {
        return
      }

      const keys: string[] = []

      if (event.ctrlKey) keys.push('CTRL')
      if (event.altKey) keys.push('ALT')
      if (event.shiftKey) keys.push('SHIFT')
      if (event.metaKey) keys.push('WIN')

      const key =
        event.key.length === 1
          ? event.key.toUpperCase()
          : event.key === ' '
            ? 'SPACE'
            : event.key.toUpperCase()

      keys.push(key)

      const hotkey = keys.join(' + ')

      setBinds((current) =>
        current.map((bind) =>
          bind.id === recordingId ? { ...bind, hotkey } : bind,
        ),
      )

      setRecordingId(null)
      setSaved(false)
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [recordingId])

  function addBind() {
    if (binds.length >= 10) return

    setBinds((current) => [
      ...current,
      {
        id: nextId,
        name: `Бинд ${current.length + 1}`,
        command: '',
        hotkey: '',
      },
    ])

    setNextId((current) => current + 1)
    setSaved(false)
  }

  function updateBind(id: number, patch: Partial<Bind>) {
    setBinds((current) =>
      current.map((bind) =>
        bind.id === id ? { ...bind, ...patch } : bind,
      ),
    )

    setSaved(false)
  }

  function removeBind(id: number) {
    setBinds((current) => current.filter((bind) => bind.id !== id))
    setSaved(false)
  }

  function saveBinds() {
    hostCommand(
      'binder:save',
      'Настройки Binder сохранены',
      { binds },
    )

    setSaved(true)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 px-8 pt-8 pb-6">
      <div className="flex items-end justify-between gap-6">
        <PageTitle
          title="BINDER"
          subtitle="Создавай собственные бинды и назначай их на клавиши."
        />

        <div className="flex items-center gap-3">
          <span className="rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm font-semibold text-muted-foreground">
            {binds.length} / 10 биндов
          </span>

          <ActionButton
            onClick={addBind}
            disabled={binds.length >= 10}
          >
            <Plus className="size-4" />
            Добавить бинд
          </ActionButton>
        </div>
      </div>

      <Panel className="flex items-center gap-4 p-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
          <Info className="size-5" />
        </span>

        <div className="min-w-0">
          <p className="font-display font-bold text-foreground">
            Как работает Binder
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Добавь команду, нажми на поле клавиши и выбери сочетание.
            Например, CTRL + ALT + Q. Сохранение и выполнение команд
            непосредственно в игре подключим к игровому модулю отдельно.
          </p>
        </div>
      </Panel>

      <div className="thin-scroll min-h-0 flex-1 overflow-y-auto">
        {binds.length === 0 ? (
          <Panel className="flex min-h-[300px] flex-col items-center justify-center gap-4 p-10 text-center">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Keyboard className="size-8" />
            </span>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Пока нет ни одного бинда
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Нажми «Добавить бинд», чтобы создать первый.
              </p>
            </div>

            <ActionButton onClick={addBind}>
              <Plus className="size-4" />
              Создать первый бинд
            </ActionButton>
          </Panel>
        ) : (
          <div className="flex flex-col gap-3">
            {binds.map((bind, index) => (
              <Panel
                key={bind.id}
                className="flex flex-col gap-4 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 font-display font-bold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <input
                      value={bind.name}
                      onChange={(event) =>
                        updateBind(bind.id, { name: event.target.value })
                      }
                      aria-label="Название бинда"
                      placeholder="Название бинда"
                      className="w-full min-w-0 bg-transparent font-display font-bold text-foreground outline-none placeholder:text-muted-foreground"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeBind(bind.id)}
                    aria-label="Удалить бинд"
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="grid grid-cols-[1fr_220px] gap-4">
                  <label className="flex min-w-0 flex-col gap-2">
                    <SectionLabel>Команда</SectionLabel>

                    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-2/60 px-4">
                      <Command className="size-4 shrink-0 text-muted-foreground" />

                      <input
                        value={bind.command}
                        onChange={(event) =>
                          updateBind(bind.id, {
                            command: event.target.value,
                          })
                        }
                        placeholder="Введи команду или текст..."
                        className="h-12 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                      />
                    </div>
                  </label>

                  <div className="flex flex-col gap-2">
                    <SectionLabel>Клавиша</SectionLabel>

                    <button
                      type="button"
                      onClick={() => setRecordingId(bind.id)}
                      className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-3 font-display text-sm font-bold transition-colors ${
                        recordingId === bind.id
                          ? 'border-primary bg-primary/15 text-primary'
                          : 'border-border bg-surface-2/60 text-foreground hover:border-primary/50'
                      }`}
                    >
                      <Keyboard className="size-4" />

                      {recordingId === bind.id
                        ? 'Нажми клавиши...'
                        : bind.hotkey || 'Назначить'}
                    </button>
                  </div>
                </div>

                {recordingId === bind.id && (
                  <p className="text-xs text-primary">
                    Нажми нужную клавишу или сочетание. ESC — отмена.
                  </p>
                )}
              </Panel>
            ))}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-border pt-4">
        <p className="text-xs text-muted-foreground">
          До 10 пользовательских биндов.
        </p>

        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-sm font-medium text-success">
              Сохранено
            </span>
          )}

          <ActionButton
            size="lg"
            onClick={saveBinds}
            disabled={binds.length === 0}
          >
            <Save className="size-4" />
            Сохранить
          </ActionButton>
        </div>
      </div>
    </div>
  )
}
