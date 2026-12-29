'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS, type Testimonial } from '@/lib/testimonials-data'
import { cn } from '@/lib/utils'

export function TestimonialsSlider({ items = TESTIMONIALS }: { items?: Testimonial[] }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  const go = useCallback(
    (idx: number, dir: 1 | -1) => {
      setDirection(dir)
      setCurrent((idx + items.length) % items.length)
    },
    [items.length],
  )

  const handlePrev = () => go(current - 1, -1)
  const handleNext = () => go(current + 1, 1)

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -24 : 24 }),
  }

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left column — Header & Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="eyebrow mb-3">Отзывы</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold leading-[1.15]">
                Слова доверителей
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий отзыв"
                className="w-11 h-11 rounded-sm border border-border hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий отзыв"
                className="w-11 h-11 rounded-sm border border-border hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground tabular-nums ml-2">
                {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right column — Editorial quote */}
          <div className="lg:col-span-8 lg:border-l lg:border-border lg:pl-14 min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <p className="font-serif italic text-xl sm:text-2xl md:text-[1.65rem] leading-[1.55] text-foreground/90 mb-8">
                  «{items[current].text}»
                </p>
                <footer className="flex items-center gap-3">
                  <span className="w-8 h-px bg-accent" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                    {items[current].name}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="flex gap-2 mt-10">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i, i > current ? 1 : -1)}
                  aria-label={`Отзыв ${i + 1}`}
                  className={cn(
                    'h-[2px] transition-all duration-300',
                    i === current ? 'w-10 bg-accent' : 'w-4 bg-border hover:bg-accent/50',
                  )}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
