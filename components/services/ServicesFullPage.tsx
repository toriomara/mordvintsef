'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ServiceGroup {
  title: string
  description: string
  items: string[]
}

interface Category {
  id: string
  num: string
  label: string
  subtitle: string
  audience: string
  priceHint: string
  priceHref: string
  practiceHref?: string
  services: ServiceGroup[]
}

const CATEGORIES: Category[] = [
  {
    id: 'criminal',
    num: '01',
    label: 'Уголовное право',
    subtitle: 'Защита на всех стадиях уголовного процесса',
    audience: 'Физические лица',
    priceHint: 'от 50 000 ₽',
    priceHref: '/prices#section-8',
    practiceHref: '/practice/ubijstvo-105',
    services: [
      {
        title: 'Защита на стадии следствия',
        description: 'Правовая помощь с момента возбуждения дела до передачи в суд.',
        items: [
          'Участие в допросах, обысках, очных ставках',
          'Обжалование задержания и меры пресечения',
          'Ходатайства об исключении недопустимых доказательств',
          'Жалобы прокурору и в суд в порядке ст. 125 УПК РФ',
        ],
      },
      {
        title: 'Суд первой инстанции',
        description: 'Представление интересов подсудимого в районных и областном судах.',
        items: [
          'Выработка стратегии защиты и позиции по делу',
          'Участие во всех заседаниях, допрос свидетелей и экспертов',
          'Ходатайства о прекращении дела и переквалификации',
          'Защита в суде с участием присяжных заседателей',
        ],
      },
      {
        title: 'Апелляция, кассация, надзор',
        description: 'Обжалование приговоров и постановлений судов всех уровней.',
        items: [
          'Апелляционные и кассационные жалобы на приговоры',
          'Надзорные жалобы в Верховный Суд РФ',
          'Обжалование избранных мер пресечения',
          'Восстановление пропущенных сроков обжалования',
        ],
      },
      {
        title: 'Защита прав потерпевшего',
        description: 'Представление интересов пострадавшего в уголовном процессе.',
        items: [
          'Признание потерпевшим и контроль за ходом расследования',
          'Гражданский иск в уголовном процессе',
          'Взыскание ущерба и морального вреда',
          'Обжалование постановлений о прекращении дела',
        ],
      },
    ],
  },
  {
    id: 'civil',
    num: '02',
    label: 'Гражданские споры',
    subtitle: 'Защита прав и интересов в судах общей юрисдикции',
    audience: 'Физические и юридические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-2',
    practiceHref: '/practice/civil',
    services: [
      {
        title: 'Договорные споры',
        description: 'Защита при нарушении условий договоров любого вида.',
        items: [
          'Взыскание долга, неустойки, штрафа и убытков',
          'Расторжение и признание договора недействительным',
          'Споры по займам, поставке, аренде, подряду',
        ],
      },
      {
        title: 'Возмещение вреда и защита потребителей',
        description: 'Взыскание ущерба имуществу и здоровью, споры с продавцами и СК.',
        items: [
          'Ущерб от ДТП, залива, пожара',
          'Споры со страховыми компаниями (ОСАГО, КАСКО)',
          'Споры с застройщиками по ДДУ и банками',
        ],
      },
      {
        title: 'Споры о собственности',
        description: 'Признание и защита прав на движимое и недвижимое имущество.',
        items: [
          'Признание права собственности в судебном порядке',
          'Оспаривание сделок купли-продажи, дарения, мены',
          'Снятие ареста и обременений с имущества',
        ],
      },
    ],
  },
  {
    id: 'arbitration',
    num: '03',
    label: 'Арбитражные дела и банкротство',
    subtitle: 'Представление интересов бизнеса в арбитражных судах',
    audience: 'Юридические лица и ИП',
    priceHint: 'от 60 000 ₽',
    priceHref: '/prices#section-3',
    practiceHref: '/practice/arbitration',
    services: [
      {
        title: 'Коммерческие и корпоративные споры',
        description: 'Защита бизнеса в спорах с контрагентами и партнёрами.',
        items: [
          'Взыскание задолженности по поставке, услугам, подряду',
          'Корпоративные конфликты участников ООО и АО',
          'Взыскание убытков и оспаривание решений собраний',
        ],
      },
      {
        title: 'Налоговые споры и банкротство',
        description: 'Защита при доначислениях и сопровождение банкротных процедур.',
        items: [
          'Оспаривание решений налоговых органов в ФНС и суде',
          'Банкротство граждан и юридических лиц',
          'Включение в реестр кредиторов и защита от субсидиарной ответственности',
        ],
      },
    ],
  },
  {
    id: 'family',
    num: '04',
    label: 'Семейное право',
    subtitle: 'Деликатная защита прав супругов и детей',
    audience: 'Физические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-2',
    practiceHref: '/practice/family',
    services: [
      {
        title: 'Расторжение брака и раздел имущества',
        description: 'Сопровождение развода и справедливый раздел активов и долгов.',
        items: [
          'Развод через суд при наличии детей или спора',
          'Раздел квартир, автомобилей, бизнеса и кредитов',
          'Оспаривание брачного договора',
        ],
      },
      {
        title: 'Алименты и споры о детях',
        description: 'Защита интересов ребёнка и родителей.',
        items: [
          'Взыскание и индексация алиментов',
          'Определение места жительства и порядка общения',
          'Установление и оспаривание отцовства',
        ],
      },
    ],
  },
  {
    id: 'housing',
    num: '05',
    label: 'Жилищные споры',
    subtitle: 'Защита прав на жилую недвижимость',
    audience: 'Физические и юридические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-2',
    practiceHref: '/practice/housing',
    services: [
      {
        title: 'Права на жильё и вселение/выселение',
        description: 'Судебная защита собственности и права пользования.',
        items: [
          'Признание права собственности, раздел жилого помещения',
          'Вселение, выселение и снятие с регистрационного учёта',
          'Споры с застройщиками, УК и ТСЖ',
        ],
      },
    ],
  },
  {
    id: 'labor',
    num: '06',
    label: 'Трудовые споры',
    subtitle: 'Защита работников и работодателей',
    audience: 'Физические и юридические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-2',
    practiceHref: '/practice/labor',
    services: [
      {
        title: 'Увольнения, выплаты и проверки',
        description: 'Своевременная защита с учётом сжатых сроков ТК РФ.',
        items: [
          'Восстановление на работе и взыскание зарплаты',
          'Защита работодателя при трудовых исках',
          'Оспаривание предписаний трудовой инспекции',
        ],
      },
    ],
  },
  {
    id: 'admin',
    num: '07',
    label: 'Административные дела (КоАП и КАС)',
    subtitle: 'Защита от штрафов и незаконных решений органов власти',
    audience: 'Физические и юридические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-4',
    practiceHref: '/practice/admin',
    services: [
      {
        title: 'КоАП РФ и КАС РФ',
        description: 'Оспаривание постановлений, лишения прав и действий должностных лиц.',
        items: [
          'Отмена постановлений ГИБДД и сохранение водительских прав',
          'Обжалование штрафов контролирующих органов',
          'Признание незаконными действий приставов и чиновников',
        ],
      },
    ],
  },
  {
    id: 'inheritance',
    num: '08',
    label: 'Наследственные споры',
    subtitle: 'Оформление и судебная защита наследственных прав',
    audience: 'Физические лица',
    priceHint: 'от 30 000 ₽',
    priceHref: '/prices#section-2',
    practiceHref: '/practice/inheritance',
    services: [
      {
        title: 'Вступление в наследство и споры',
        description: 'Работа с нотариусами, архивами и судебное представительство.',
        items: [
          'Восстановление пропущенного срока принятия наследства',
          'Оспаривание завещания и выделение обязательной доли',
          'Раздел наследственного имущества и споры о долгах',
          'Установление факта фактического принятия наследства',
        ],
      },
    ],
  },
  {
    id: 'consultation',
    num: '09',
    label: 'Консультации и документы',
    subtitle: 'Правовой анализ, договоры и процессуальные документы',
    audience: 'Физические и юридические лица',
    priceHint: 'от 3 000 ₽',
    priceHref: '/prices#section-1',
    practiceHref: '/practice/contracts',
    services: [
      {
        title: 'Консультации и правовая экспертиза',
        description: 'Очно в офисе, по телефону или онлайн.',
        items: [
          'Устная консультация и адвокатский запрос — от 3 000 ₽',
          'Письменная правовая справка — от 5 000 ₽ (с изучением документов — от 8 000 ₽)',
          'Иски, жалобы, ходатайства — от 10 000 ₽',
          'Составление проектов договоров — от 15 000 ₽',
        ],
      },
    ],
  },
]

export function ServicesFullPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left TOC */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28">
              <p className="eyebrow mb-3">Разделы услуг</p>
              <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
                {CATEGORIES.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="flex items-baseline gap-2.5 px-3 py-2 text-xs lg:text-sm text-muted-foreground hover:text-accent hover:bg-card rounded-sm border border-border lg:border-0 lg:border-l lg:border-border lg:hover:border-accent whitespace-nowrap lg:whitespace-normal transition-colors shrink-0"
                  >
                    <span className="font-serif text-[11px] text-accent tabular-nums">
                      {cat.num}
                    </span>
                    <span>{cat.label}</span>
                  </a>
                ))}
              </nav>

              <div className="hidden lg:block mt-8 pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  Минимальные ставки утверждены Советом АП Волгоградской области от 01.03.2024.
                </p>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href="/prices">Полный прейскурант</Link>
                </Button>
              </div>
            </aside>

            {/* Open Catalog */}
            <div className="lg:col-span-9 divide-y divide-border border-t border-border">
              {CATEGORIES.map((cat) => (
                <section
                  key={cat.id}
                  id={cat.id}
                  className="py-10 md:py-12 scroll-mt-28"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2">
                        <span className="text-accent font-serif text-sm tabular-nums">
                          {cat.num}
                        </span>
                        <span>{cat.audience}</span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                        {cat.label}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-1.5">{cat.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 shrink-0">
                      <Link
                        href={cat.priceHref}
                        className="font-serif text-lg font-bold text-foreground hover:text-accent tabular-nums transition-colors"
                      >
                        {cat.priceHint}
                      </Link>
                      {cat.practiceHref && (
                        <Link
                          href={cat.practiceHref}
                          className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-foreground inline-flex items-center gap-1 transition-colors"
                        >
                          Подробнее
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                    {cat.services.map((group) => (
                      <div key={group.title} className="border-t border-border/70 pt-4">
                        <h3 className="font-serif text-lg font-semibold mb-1">
                          {group.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-3.5 leading-relaxed">
                          {group.description}
                        </p>
                        <ul className="space-y-2">
                          {group.items.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0E1B26] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-3">
            Консультация
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Не нашли нужный вопрос в перечне?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Опишите вашу ситуацию — подскажу перспективы и согласую порядок работы.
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
