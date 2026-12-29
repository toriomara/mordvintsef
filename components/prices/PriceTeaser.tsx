import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getPriceSection, rowPriceLabel, type PriceRow } from '@/lib/prices'

interface PriceTeaserProps {
  sectionIds: string[]
  title?: string
  subtitle?: string
  maxRows?: number
}

export function PriceTeaser({
  sectionIds,
  title = 'Ориентировочная стоимость услуг',
  subtitle = 'Минимальные ставки по решению Совета АП Волгоградской области от 01.03.2024',
  maxRows = 5,
}: PriceTeaserProps) {
  const collected: PriceRow[] = []

  for (const id of sectionIds) {
    const section = getPriceSection(id)
    if (!section) continue
    for (const group of section.groups) {
      for (const row of group.rows) {
        collected.push(row)
        if (collected.length >= maxRows) break
      }
      if (collected.length >= maxRows) break
    }
    if (collected.length >= maxRows) break
  }

  if (collected.length === 0) return null

  const firstSection = getPriceSection(sectionIds[0])
  const pricesHref = firstSection ? `/prices#section-${firstSection.number}` : '/prices'

  return (
    <section className="py-14 border-t border-border bg-card/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="eyebrow mb-2">Прейскурант</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">{title}</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <Link
            href={pricesHref}
            className="text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-foreground inline-flex items-center gap-1.5 border-b border-accent/40 pb-1 w-fit shrink-0 transition-colors"
          >
            Весь прейскурант
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="border-t border-border divide-y divide-border">
          {collected.map((row, idx) => (
            <div
              key={idx}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
            >
              <span className="text-sm text-foreground/90 leading-relaxed">{row.service}</span>
              <span className="font-serif font-bold text-base text-foreground tabular-nums whitespace-nowrap shrink-0">
                {rowPriceLabel(row)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
