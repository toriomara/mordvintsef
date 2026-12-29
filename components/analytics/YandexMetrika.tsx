'use client'

import { Suspense, useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { YM_ID, reachGoal } from '@/lib/metrika'

function MetrikaTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstRender = useRef(true)

  // SPA navigation hits
  useEffect(() => {
    const query = searchParams.toString()
    const url = query ? `${pathname}?${query}` : pathname

    // First load is already tracked by ym(id, 'init', ...)
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (typeof window !== 'undefined' && typeof window.ym === 'function') {
      window.ym(YM_ID, 'hit', url, {
        referer: document.referrer,
      })
    }
  }, [pathname, searchParams])

  // Delegated click goals for phone, Telegram, WhatsApp
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href') || ''
      if (href.startsWith('tel:')) {
        reachGoal('phone_click')
      } else if (href.includes('telegram.me') || href.includes('t.me/')) {
        reachGoal('telegram_click')
      } else if (href.includes('wa.me')) {
        reachGoal('whatsapp_click')
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}

export function YandexMetrika() {
  return (
    <Suspense fallback={null}>
      <MetrikaTracker />
    </Suspense>
  )
}
