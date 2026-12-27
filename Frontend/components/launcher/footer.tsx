'use client'

import { useEffect } from 'react'
import { APP_VERSION } from '@/lib/data'
import { useLauncher } from './launcher-context'

export function Footer() {
  return (
    <footer className="mx-8 flex h-12 shrink-0 items-center gap-3 border-t border-border">
      <span aria-hidden className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
      <span className="font-display text-sm font-bold tracking-[0.12em] text-muted-foreground">{APP_VERSION}</span>
      <HostToast />
    </footer>
  )
}

function HostToast() {
  const { toast, dismissToast } = useLauncher()

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(dismissToast, 2600)
    return () => clearTimeout(timer)
  }, [toast, dismissToast])

  return (
    <div role="status" aria-live="polite" className="ml-auto">
      {toast ? (
        <p key={toast.id} className="page-in flex items-center gap-2 text-sm text-muted-foreground">
          <span
            aria-hidden
            className={toast.delivered ? 'size-1.5 rounded-full bg-success' : 'size-1.5 rounded-full bg-muted-foreground'}
          />
          <span className="text-foreground/90">{toast.text}</span>
          <span>
            {toast.delivered ? '— отправлено в приложение' : '— мост C# недоступен в браузере'}
          </span>
        </p>
      ) : null}
    </div>
  )
}
