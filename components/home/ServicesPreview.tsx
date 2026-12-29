'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    num: '01',
    title: 'Уголовные дела',
    desc: 'Защита на доследственной проверке, следствии, в суде первой, апелляционной и кассационной инстанций. Срочный выезд при задержании и обыске.',
    price: 'от 50 000 ₽',
    href: '/services#criminal',
  },
  {
    num: '02',
    title: 'Гражданские споры',
    desc: 'Взыскание долгов, споры о собственности, возмещение ущерба, оспаривание сделок и защита прав потребителей в судах общей юрисдикции.',
    price: 'от 30 000 ₽',
    href: '/practice/civil',
  },
  {
    num: '03',
    title: 'Арбитражные дела и банкротство',
    desc: 'Представление интересов бизнеса и предпринимателей в арбитражных судах, корпоративные конфликты и процедуры банкротства.',
    price: 'от 60 000 ₽',
    href: '/practice/arbitration',
  },
  {
    num: '04',
    title: 'Административные дела',
    desc: 'Оспаривание штрафов, постановлений и предписаний по КоАП и КАС РФ, защита от незаконных действий органов власти и приставов.',
    price: 'от 30 000 ₽',
    href: '/practice/admin',
  },
  {
    num: '05',
    title: 'Семейное и наследственное право',
    desc: 'Расторжение брака, раздел имущества, споры о детях и алиментах, восстановление срока и оспаривание завещаний.',
    price: 'от 30 000 ₽',
    href: '/practice/family',
  },
  {
    num: '06',
    title: 'Консультации и документы',
    desc: 'Устные и письменные правовые заключения, адвокатские запросы, иски, жалобы, ходатайства и разработка договоров.',
    price: 'от 3 000 ₽',
    href: '/prices#section-1',
  },
]

export function ServicesPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-20 md:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow mb-3">Специализация</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
              Юридическая помощь
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-medium text-foreground hover:text-accent inline-flex items-center gap-1.5 border-b border-foreground/30 hover:border-accent pb-1 w-fit transition-colors"
          >
            Все услуги и состав работ
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="border-t border-border">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={service.href}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline py-7 border-b border-border hover:bg-card/70 px-2 md:px-4 -mx-2 md:-mx-4 transition-colors"
              >
                <span className="md:col-span-1 font-serif text-sm text-accent tabular-nums">
                  {service.num}
                </span>
                <h3 className="md:col-span-4 font-serif text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="md:col-span-5 text-sm text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 mt-1 md:mt-0">
                  <span className="text-sm font-semibold tabular-nums text-foreground whitespace-nowrap">
                    {service.price}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
