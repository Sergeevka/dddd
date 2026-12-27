'use client'

import { useEffect, useState } from 'react'
import { carouselItems, type CarouselItem } from '@/lib/data'
import { GameCarousel } from '../game-carousel'
import { GameInformationPanel } from '../game-information-panel'
import { useLauncher } from '../launcher-context'

const gamePages = new Set(['radmir', 'hassle'])

export function HomePage() {
  const { navigate, command, selectedGameId, setSelectedGameId } = useLauncher()
  const [selected, setSelected] = useState(() =>
    Math.max(0, carouselItems.findIndex((item) => item.id === selectedGameId)),
  )
  const item = carouselItems[selected]

  const select = (index: number) => {
    setSelected(index)
    const id = carouselItems[index].id
    if (gamePages.has(id)) setSelectedGameId(id)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, [contenteditable="true"]')) return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setSelected((s) => (s - 1 + carouselItems.length) % carouselItems.length)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setSelected((s) => (s + 1) % carouselItems.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openDetails = (target: CarouselItem) => {
    if (gamePages.has(target.id)) {
      setSelectedGameId(target.id)
      navigate('games')
    } else if (target.action.kind === 'navigate') {
      navigate(target.action.target)
    }
  }

  const runAction = () => {
    if (item.action.kind === 'launch') {
      command('game:launch', `Запуск ${item.title}`, { gameId: item.id })
    } else {
      openDetails(item)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col pt-8 pb-6">
      <GameCarousel items={carouselItems} selected={selected} onSelect={select} onDetails={openDetails} />
      <GameInformationPanel item={item} onAction={runAction} />
    </div>
  )
}
