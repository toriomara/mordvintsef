'use client'

import Link from 'next/link'
import { FileText, ExternalLink, ArrowRight, Phone, Info } from 'lucide-react'
import { PRICE_SECTIONS, PRICES_SOURCE_URL, rowPriceLabel } from '@/lib/prices'
import { Button } from '@/components/ui/button'

export function PricesContent() {
  return (
    <>
      {/* Intro & Source */}
      <section className="py-10 border-b border-border bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
              Ниже приведены минимальные ставки вознаграждения, утверждённые{' '}
              <strong className="text-foreground font-medium">
                Решением Совета Адвокатской палаты Волгоградской области от
                01.03.2024
              </strong>{' '}
              (Приложение № 1 «Рекомендации по оплате юридической помощи при
              заключении адвокатами соглашений (договоров) по различным
              категориям дел»). Итоговая стоимость определяется письменным
              соглашением в соответствии со ст. 25 Федерального закона № 63-ФЗ.
            </p>
            <a
              href={PRICES_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-foreground transition-colors"
            >
              <FileText className="w-4 h-4 shrink-0" />
              Официальный документ Совета АПВО от 01.03.2024 (PDF)
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Open Price Ledger */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky TOC */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28">
              <p className="eyebrow mb-3">Оглавление</p>
              <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
                {PRICE_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#section-${sec.number}`}
                    className="flex items-baseline gap-2.5 px-3 py-2 text-xs lg:text-sm text-muted-foreground hover:text-accent hover:bg-card rounded-sm border border-border lg:border-0 lg:border-l lg:border-border lg:hover:border-accent whitespace-nowrap lg:whitespace-normal transition-colors shrink-0"
                  >
                    <span className="font-serif text-[11px] text-accent tabular-nums">
                      0{sec.number}
                    </span>
                    <span>{sec.shortTitle}</span>
                  </a>
                ))}
              </nav>
            </aside>

            {/* Sections */}
            <div className="lg:col-span-9 space-y-14">
              {PRICE_SECTIONS.map((sec) => (
                <div
                  key={sec.id}
                  id={`section-${sec.number}`}
                  className="scroll-mt-28"
                >
                  <div className="pb-4 border-b-2 border-foreground/85 mb-2 flex items-baseline gap-4">
                    <span className="font-serif text-sm text-accent tabular-nums shrink-0">
                      0{sec.number}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                      {sec.title}
                    </h2>
                  </div>

                  {sec.groups.map((group, gIdx) => (
                    <div key={group.title || gIdx} className="mt-6 first:mt-2">
                      {group.title && (
                        <h3 className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-accent pb-2 border-b border-border">
                          {group.title}
                        </h3>
                      )}
                      <div className="divide-y divide-border">
                        {group.rows.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-8 hover:bg-card/60 px-2 -mx-2 transition-colors"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="text-sm sm:text-[15px] text-foreground leading-relaxed">
                                {row.service}
                              </div>
                              {row.note && (
                                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                  {row.note}
                                </p>
                              )}
                            </div>
                            <div className="shrink-0 font-serif font-bold text-base sm:text-lg text-foreground tabular-nums whitespace-nowrap sm:text-right">
                              {rowPriceLabel(row)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {/* Disclaimer */}
              <div className="border-t border-b border-border py-5 flex items-start gap-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  Информация о минимальных ставках носит справочный характер и
                  не является публичной офертой (ст. 437 ГК РФ). Окончательный
                  размер вознаграждения и порядок оплаты согласовываются
                  индивидуально и фиксируются в письменном соглашении.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0E1B26] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-3">
            Индивидуальный расчёт
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Нужна оценка стоимости по вашему делу?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Опишите ситуацию на первичной консультации — согласуем план работы и
            точную стоимость по договору.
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
