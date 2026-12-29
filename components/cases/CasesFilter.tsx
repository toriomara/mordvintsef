'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CASES, CATEGORY_LABELS, type CaseCategory } from '@/lib/cases-data'
import { cn } from '@/lib/utils'

const FILTERS: { value: CaseCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Все дела' },
  { value: 'criminal', label: 'Уголовные' },
  { value: 'civil', label: 'Гражданские' },
  { value: 'administrative', label: 'Административные' },
  { value: 'arbitration', label: 'Арбитраж и банкротство' },
]

export function CasesFilter() {
  const [active, setActive] = useState<CaseCategory | 'all'>('all')

  const filtered = active === 'all' ? CASES : CASES.filter((c) => c.category === active)

  return (
    <div>
      {/* Underline filter tabs */}
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-border mb-10">
        {FILTERS.map((f) => {
          const count =
            f.value === 'all'
              ? CASES.length
              : CASES.filter((c) => c.category === f.value).length
          const isActive = active === f.value
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setActive(f.value)}
              className={cn(
                'relative pb-3.5 text-sm font-medium transition-colors whitespace-nowrap',
                isActive
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <span>{f.label}</span>
              <span className="ml-2 text-xs text-accent tabular-nums">{count}</span>
              {isActive && (
                <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-accent" />
              )}
            </button>
          )
        })}
      </div>

      {/* Dossier grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-r border-b border-border bg-card/50 hover:bg-card p-6 md:p-8 flex flex-col justify-between gap-5 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                    {CATEGORY_LABELS[item.category]}
                    {item.date ? ` · ${item.date}` : ''}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent border border-accent/40 px-2 py-0.5 rounded-sm">
                    {item.outcome}
                  </span>
                </div>

                <h3 className="font-serif text-lg md:text-xl font-semibold text-foreground leading-snug mb-3">
                  {item.article}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
