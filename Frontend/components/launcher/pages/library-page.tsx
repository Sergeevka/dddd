'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Download, FolderOpen, Play, ShieldCheck } from 'lucide-react'
import { libraryGames } from '@/lib/data'
import { useLauncher } from '../launcher-context'
import { ActionButton, PageTitle, Panel, Segmented, StatusIndicator } from '../primitives'

type Filter = 'all' | 'installed' | 'updates'

export function LibraryPage() {
  const { command, navigate, setSelectedGameId } = useLauncher()
  const [filter, setFilter] = useState<Filter>('all')

  const games = libraryGames.filter((game) => {
    if (filter === 'installed') return game.installed
    if (filter === 'updates') return game.updateAvailable
    return true
  })

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 px-8 pt-8 pb-6">
      <div className="flex items-end justify-between gap-6">
        <PageTitle title="Библиотека" subtitle="Установленные игры и модули HELPER PLAYER." />
        <Segmented
          label="Фильтр библиотеки"
          value={filter}
          onChange={setFilter}
          className="w-[420px]"
          options={[
            { value: 'all', label: 'Все' },
            { value: 'installed', label: 'Установлено' },
            { value: 'updates', label: 'Обновления' },
          ]}
        />
      </div>

      <Panel className="thin-scroll min-h-0 flex-1 overflow-y-auto p-3">
        {games.length === 0 ? (
          <p className="p-10 text-center text-muted-foreground">В этой категории пока ничего нет.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {games.map((game) => (
              <li
                key={game.id}
                className="group flex items-center gap-6 rounded-2xl p-3 transition-colors hover:bg-surface-2/60"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGameId(game.id)
                    navigate('games')
                  }}
                  className="relative h-24 w-[72px] shrink-0 overflow-hidden rounded-xl ring-1 ring-border transition group-hover:ring-primary/60"
                  aria-label={`Открыть ${game.title}`}
                >
                  <Image src={game.image} alt="" fill sizes="72px" className="object-cover" />
                </button>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-muted-foreground">
                    {game.category}
                  </span>
                  <span className="font-display text-xl font-extrabold text-foreground">{game.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {game.installed
                      ? `Версия ${game.version} · ${game.size} · ${game.lastPlayed ? `Последний запуск: ${game.lastPlayed}` : 'Ещё не запускалась'}`
                      : `Не установлено · ${game.size}`}
                  </span>
                </div>

                <StatusIndicator
                  tone={!game.installed ? 'muted' : game.updateAvailable ? 'accent' : 'success'}
                  label={!game.installed ? 'НЕ УСТАНОВЛЕНО' : game.updateAvailable ? 'ЕСТЬ ОБНОВЛЕНИЕ' : 'ГОТОВ К ЗАПУСКУ'}
                />

                <div className="flex shrink-0 items-center gap-2">
                  <ActionButton
                    variant="ghost"
                    size="sm"
                    aria-label={`Проверить файлы ${game.title}`}
                    disabled={!game.installed}
                    onClick={() => command('game:verify', `Проверка файлов ${game.title}`, { gameId: game.id })}
                  >
                    <ShieldCheck className="size-4" />
                  </ActionButton>
                  <ActionButton
                    variant="ghost"
                    size="sm"
                    aria-label={`Папка ${game.title}`}
                    disabled={!game.installed}
                    onClick={() => command('game:open-folder', `Папка ${game.title}`, { gameId: game.id })}
                  >
                    <FolderOpen className="size-4" />
                  </ActionButton>
                  {game.installed ? (
                    <ActionButton
                      size="sm"
                      className="w-36"
                      onClick={() =>
                        command(
                          game.updateAvailable ? 'game:install' : 'game:launch',
                          game.updateAvailable ? `Обновление ${game.title}` : `Запуск ${game.title}`,
                          { gameId: game.id },
                        )
                      }
                    >
                      {game.updateAvailable ? <Download className="size-4" /> : <Play className="size-4 fill-current" />}
                      {game.updateAvailable ? 'Обновить' : 'Играть'}
                    </ActionButton>
                  ) : (
                    <ActionButton size="sm" className="w-36" disabled>
                      Скоро
                    </ActionButton>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}
