'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { HIGHLIGHTED_CASES, CATEGORY_LABELS } from '@/lib/cases-data'

export function CasesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  // Keep the homepage showcase balanced: 4 strongest cases in a crisp 2x2 grid
  const featured = HIGHLIGHTED_CASES.slice(0, 4)

  return (
    <section ref={ref} className="py-20 md:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-3">Судебная практика</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
              Знаковые дела
            </h2>
          </div>
          <Link
            href="/cases"
            className="text-sm font-medium text-foreground hover:text-accent inline-flex items-center gap-1.5 border-b border-foreground/30 hover:border-accent pb-1 w-fit transition-colors"
          >
            Смотреть всю практику
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {featured.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="border-r border-b border-border bg-card/50 hover:bg-card p-7 md:p-9 flex flex-col justify-between gap-6 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {CATEGORY_LABELS[item.category]}
                    {item.date ? ` · ${item.date}` : ''}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent border border-accent/40 px-2.5 py-1 rounded-sm">
                    {item.outcome}
                  </span>
                </div>

                <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground leading-snug mb-3">
                  {item.article}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                  {item.description}
                </p>
              </div>

              <Link
                href="/cases"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/75 hover:text-accent inline-flex items-center gap-1.5 w-fit transition-colors"
              >
                Подробнее в архиве дел
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
