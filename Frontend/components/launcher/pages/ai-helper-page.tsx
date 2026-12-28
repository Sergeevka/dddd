
'use client'

import { Bot, Sparkles, Crown } from 'lucide-react'
import { useLauncher } from '../launcher-context'
import { ActionButton } from '../primitives'

export function AiHelperPage() {
  const { command } = useLauncher()

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-8">
      <div>
        <p className="text-xs font-bold tracking-[0.22em] text-muted-foreground">
          HELPER PLAYER · AI
        </p>
        <h1 className="mt-2 text-3xl font-black text-foreground">
          AI Helper
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Умный помощник для RADMIR RP и HASSLE Online.
        </p>
      </div>

      <section className="rounded-3xl border border-border bg-surface p-8">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10">
            <Bot className="size-7 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">AI Helper Pro</h2>
            <p className="text-sm text-muted-foreground">
              Ваш персональный игровой помощник
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border p-5">
            <Sparkles className="size-5 text-primary" />
            <h3 className="mt-3 font-semibold">Умные подсказки</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Помощь и ответы на игровые вопросы.
            </p>
          </div>

          <div className="rounded-2xl border border-border p-5">
            <Crown className="size-5 text-primary" />
            <h3 className="mt-3 font-semibold">Подписка Pro</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              250 ₽ / месяц
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold">AI Helper</p>
            <p className="text-sm text-muted-foreground">
              Подписка на 30 дней
            </p>
          </div>
          <ActionButton
            size="lg"
            onClick={() =>
              command('ai-helper:subscribe', 'Оформление AI Helper Pro')
            }
          >
            Оформить
          </ActionButton>
        </div>
      </section>
    </div>
  )
}
