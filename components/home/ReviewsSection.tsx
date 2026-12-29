'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, ArrowUpRight } from 'lucide-react'
import { platformReviews } from '@/lib/reviews-config'

function formatReviewsCount(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return `${count} отзыв`
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} отзыва`
  return `${count} отзывов`
}

export function ReviewsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="py-16 md:py-20 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">Репутация</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold">
              Независимые площадки и рейтинги
            </h2>
          </div>
          <p className="text-xs text-muted-foreground max-w-sm">
            Проверенные отзывы доверителей на картах и профильных юридических агрегаторах
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-border">
          {platformReviews.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group border-r border-b border-border p-5 md:p-6 bg-card/40 hover:bg-card flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground/80 group-hover:text-accent transition-colors">
                  {p.name}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
              </div>

              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl font-bold tabular-nums text-foreground">
                    {p.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    / {p.rating > 5 ? '10' : '5'}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
                  <Star className="w-3 h-3 text-accent fill-accent shrink-0" />
                  <span>{formatReviewsCount(p.reviews)}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
