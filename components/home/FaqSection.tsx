const faqs = [
  {
    num: "01",
    question: "Что делать, если вызвали на допрос или задержали?",
    answer:
      "Не давайте показания без участия адвоката и воспользуйтесь правом по ст. 51 Конституции РФ. Как можно раньше свяжитесь со мной по телефону +7 (960) 867-01-39 — подскажу, как действовать на первом этапе, и при необходимости выеду к месту следственных действий.",
  },
  {
    num: "02",
    question: "Как проходит консультация и что взять с собой?",
    answer:
      "Встреча проходит очно в офисе в Волгограде (ул. Коммунистическая, д. 21, оф. 46) либо дистанционно по телефону или видеосвязи. Желательно взять копии документов: повестки, постановления, договоры, переписку, судебные акты.",
  },
  {
    num: "03",
    question: "Гарантируется ли конфиденциальность обращения?",
    answer:
      "Да. Согласно ст. 8 закона № 63-ФЗ, любые сведения, связанные с оказанием юридической помощи, составляют адвокатскую тайну — адвокат не может быть допрошен в качестве свидетеля об этих обстоятельствах.",
  },
  {
    num: "04",
    question: "От чего зависит стоимость услуг адвоката?",
    answer:
      "Размер гонорара зависит от категории дела, сложности, объёма материалов и стадии процесса. Точная стоимость и порядок оплаты (разово или поэтапно) обсуждаются после изучения ситуации и фиксируются в письменном соглашении.",
  },
  {
    num: "05",
    question: "Работаете ли вы с клиентами из других регионов?",
    answer:
      "Да. Консультации, подготовка процессуальных документов и правовой анализ возможны дистанционно для доверителей из любого региона. Участие в заседаниях за пределами Волгоградской области согласовывается отдельно.",
  },
  {
    num: "06",
    question: "Можно ли подключиться, если дело уже в суде?",
    answer:
      "Да, вступить в дело можно на любой стадии — в суде первой инстанции, при апелляционном или кассационном обжаловании. Чем раньше защитник изучит материалы, тем больше законных инструментов удаётся задействовать.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function FaqSection() {
  return (
    <section className="py-20 md:py-28 bg-card border-b border-border">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-3">Ответы на вопросы</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">
            Частые вопросы
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Ключевые сведения о консультации, адвокатской тайне и порядке работы
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 border-t border-border">
          {faqs.map((item) => (
            <div
              key={item.num}
              className="py-7 border-b border-border flex items-start gap-5"
            >
              <span className="font-serif text-sm text-accent tabular-nums pt-1 shrink-0">
                {item.num}
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold leading-snug mb-2.5 text-foreground">
                  {item.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
