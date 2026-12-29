import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  GENERAL_PRACTICE_AREAS,
  CRIMINAL_PRACTICE_AREAS,
  type PracticeAreaData,
} from '@/lib/practice-areas'
import { PriceTeaser } from '@/components/prices/PriceTeaser'

const WORK_STEPS = [
  {
    num: '01',
    title: 'Консультация и разбор',
    text: 'Анализ вашей ситуации, имеющихся документов и первичных рисков.',
  },
  {
    num: '02',
    title: 'Правовая позиция',
    text: 'Формирование стратегии защиты, расчёт сроков и согласование гонорара.',
  },
  {
    num: '03',
    title: 'Сбор доказательств',
    text: 'Адвокатские запросы, ходатайства, экспертизы и подготовка документов.',
  },
  {
    num: '04',
    title: 'Защита в инстанциях',
    text: 'Ведение дела на следствии, в суде и при обжаловании решений.',
  },
]

export function PracticeAreaContent({ area }: { area: PracticeAreaData }) {
  const peerList =
    area.group === 'criminal'
      ? CRIMINAL_PRACTICE_AREAS.filter((a) => a.slug !== area.slug)
      : GENERAL_PRACTICE_AREAS.filter((a) => a.slug !== area.slug)

  return (
    <>
      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6">
            {area.paragraphs.map((text, i) => (
              <p
                key={i}
                className="text-base md:text-lg text-foreground/85 leading-[1.8]"
              >
                {text}
              </p>
            ))}
          </div>

          {/* 4-step workflow */}
          <div className="mt-16 pt-12 border-t border-border">
            <p className="eyebrow mb-2">Порядок работы</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-8">
              Как строится защита
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORK_STEPS.map((step) => (
                <div key={step.num} className="border-t border-border pt-4">
                  <span className="font-serif text-xs text-accent tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-lg font-semibold mt-1.5 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <PriceTeaser sectionIds={area.priceSections} maxRows={4} />

      {/* Other areas */}
      <section className="py-14 border-t border-border bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-serif text-2xl font-bold">
              {area.group === 'criminal'
                ? 'Другие категории уголовных дел'
                : 'Другие направления практики'}
            </h2>
            <Link
              href="/practice"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-foreground inline-flex items-center gap-1 shrink-0"
            >
              Все разделы
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
            {peerList.map((a) => (
              <Link
                key={a.slug}
                href={`/practice/${a.slug}`}
                className="group border-r border-b border-border p-4 bg-card/40 hover:bg-card flex items-center justify-between gap-3 transition-colors"
              >
                <span className="text-sm font-medium group-hover:text-accent transition-colors">
                  {a.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0E1B26] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-3">
            Консультация адвоката
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Ваше дело — в надёжных руках
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Расскажите о своей ситуации — предложу законное и выверенное решение.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
            <Button asChild size="xl" variant="gold">
              <Link href="/contacts">
                Записаться на консультацию
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="border-white/25 text-white hover:border-[#C9A96E] hover:text-[#C9A96E] hover:bg-transparent tabular-nums"
            >
              <a href="tel:+79608670139">
                <Phone className="mr-2 w-4 h-4" />
                +7 (960) 867-01-39
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
