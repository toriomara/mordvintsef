'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CRIMINAL_PRACTICE_AREAS } from '@/lib/practice-areas'

interface PracticeArea {
  id: string
  num: string
  title: string
  experience: string
  description: string
  highlights: string[]
  stats: { label: string; value: string }[]
  href: string
}

const AREAS: PracticeArea[] = [
  {
    id: 'criminal',
    num: '01',
    title: 'Уголовное право',
    experience: 'Основная специализация с 2008 года',
    description:
      'Защита на стадии доследственной проверки, предварительного следствия и в судах всех инстанций. Работаю как в интересах обвиняемых, так и потерпевших.',
    highlights: [
      'Экономические и должностные преступления (ст. 159, 160, 290, 292 УК РФ)',
      'Преступления против личности и половой неприкосновенности',
      'Наркотические составы (ст. 228, 228.1 УК РФ)',
      'Апелляция, кассация и надзор в Верховном Суде РФ',
    ],
    stats: [
      { label: 'Лет практики', value: '18+' },
      { label: 'Уголовных дел*', value: '300+' },
      { label: 'Оправдательных приговоров*', value: '12' },
    ],
    href: '/practice/ubijstvo-105',
  },
  {
    id: 'civil',
    num: '02',
    title: 'Гражданские споры',
    experience: 'Суды общей юрисдикции',
    description:
      'Представление интересов физических и юридических лиц по имущественным, договорным и деликтным спорам с доведением до реального исполнения.',
    highlights: [
      'Взыскание долгов и убытков по договорам',
      'Споры о праве собственности и разделе имущества',
      'Возмещение ущерба от ДТП, залива, пожара',
      'Оспаривание сделок и защита прав потребителей',
    ],
    stats: [
      { label: 'Лет практики', value: '18+' },
      { label: 'Гражданских дел*', value: '400+' },
      { label: 'Положительных исходов*', value: '87%' },
    ],
    href: '/practice/civil',
  },
  {
    id: 'arbitration',
    num: '03',
    title: 'Арбитраж и банкротство',
    experience: 'Защита бизнеса и граждан',
    description:
      'Сопровождаю споры с контрагентами, налоговыми органами и процедуры банкротства в Арбитражном суде Волгоградской области и вышестоящих инстанциях.',
    highlights: [
      'Взыскание дебиторской задолженности',
      'Налоговые и корпоративные конфликты',
      'Банкротство граждан и юридических лиц',
      'Оспаривание сделок и защита от субсидиарной ответственности',
    ],
    stats: [
      { label: 'Лет практики', value: '12+' },
      { label: 'Арбитражных дел*', value: '150+' },
      { label: 'Взыскано (млн ₽)*', value: '180+' },
    ],
    href: '/practice/arbitration',
  },
  {
    id: 'family',
    num: '04',
    title: 'Семейное право',
    experience: 'Деликатные семейные споры',
    description:
      'Защита прав супругов и детей при разводе, разделе имущества, определении порядка общения и взыскании алиментов.',
    highlights: [
      'Раздел совместно нажитого имущества и долгов',
      'Место жительства и порядок общения с ребёнком',
      'Алименты и их индексация',
      'Оспаривание брачного договора',
    ],
    stats: [
      { label: 'Семейных дел*', value: '200+' },
      { label: 'Дел о детях*', value: '80+' },
      { label: 'Разделов имущества*', value: '120+' },
    ],
    href: '/practice/family',
  },
  {
    id: 'housing',
    num: '05',
    title: 'Жилищные споры',
    experience: 'Защита прав на недвижимость',
    description:
      'Дела о признании права собственности, вселении и выселении, защите дольщиков и спорах с управляющими компаниями.',
    highlights: [
      'Признание права собственности на жильё и доли',
      'Взыскание неустойки с застройщика по ДДУ',
      'Выселение, вселение и снятие с регистрации',
      'Споры с управляющими компаниями и ТСЖ',
    ],
    stats: [
      { label: 'Жилищных дел*', value: '120+' },
      { label: 'С застройщиками*', value: '40+' },
      { label: 'Положительных исходов*', value: '91%' },
    ],
    href: '/practice/housing',
  },
  {
    id: 'admin',
    num: '06',
    title: 'Административные дела',
    experience: 'КоАП и КАС РФ',
    description:
      'Обжалование штрафов, постановлений ГИБДД, лишения водительских прав и незаконных решений органов власти и приставов.',
    highlights: [
      'Отмена постановлений по ст. 12.26, 12.13 КоАП РФ',
      'Оспаривание действий судебных приставов',
      'Защита при проверках надзорных органов',
      'Административные иски по КАС РФ',
    ],
    stats: [
      { label: 'Административных дел*', value: '250+' },
      { label: 'Отменённых штрафов*', value: '180+' },
      { label: 'Положительных исходов*', value: '72%' },
    ],
    href: '/practice/admin',
  },
  {
    id: 'inheritance',
    num: '07',
    title: 'Наследственные споры',
    experience: 'Защита наследственных прав',
    description:
      'Восстановление пропущенного срока, оспаривание завещания, выделение обязательной доли и раздел наследства.',
    highlights: [
      'Восстановление срока принятия наследства',
      'Оспаривание завещания',
      'Обязательная доля в наследстве',
      'Раздел имущества и споры о долгах наследодателя',
    ],
    stats: [
      { label: 'Наследственных дел*', value: '90+' },
      { label: 'Оспоренных завещаний*', value: '25+' },
      { label: 'Положительных исходов*', value: '84%' },
    ],
    href: '/practice/inheritance',
  },
]

export function PracticeContent() {
  return (
    <>
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-border">
            {AREAS.map((area) => (
              <div
                key={area.id}
                id={area.id}
                className="border-r border-b border-border bg-card/40 hover:bg-card p-7 md:p-9 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-serif text-sm text-accent tabular-nums">
                      {area.num}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {area.experience}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">
                    {area.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {area.description}
                  </p>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border mb-6">
                    {area.stats.map((s) => (
                      <div key={s.label}>
                        <div className="font-serif text-xl md:text-2xl font-bold text-foreground tabular-nums">
                          {s.value}
                        </div>
                        <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2">
                    {area.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/85">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={area.href}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-foreground inline-flex items-center gap-1.5 w-fit transition-colors"
                >
                  Подробнее о направлении
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            * [ЗАГЛУШКА: ориентировочные показатели практики — рекомендуется уточнить и подтвердить точные цифры с адвокатом.]
          </p>

          {/* Criminal law specialization pages */}
          <div className="mt-16 pt-12 border-t border-border">
            <p className="eyebrow mb-2">Уголовная защита</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">
              Категории уголовных дел
            </h2>
            <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
              Подробная информация о защите по наиболее серьёзным статьям УК РФ в Волгограде
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
              {CRIMINAL_PRACTICE_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/practice/${area.slug}`}
                  className="group border-r border-b border-border p-5 bg-card/40 hover:bg-card flex flex-col justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="font-serif text-lg font-semibold group-hover:text-accent transition-colors mb-1">
                      {area.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {area.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0E1B26] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-3">
            Консультация
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Ваше дело — в надёжных руках
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Расскажите о своей ситуации — разберу перспективы и предложу план защиты.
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
