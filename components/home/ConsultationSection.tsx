"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICE_HIGHLIGHTS, formatPrice } from "@/lib/prices";

const formats = [
  {
    num: "01",
    title: "Первичная консультация",
    format: "Очно · телефон · онлайн",
    description:
      "Разбор ситуации, анализ документов, оценка рисков и понятный план дальнейших действий.",
  },
  {
    num: "02",
    title: "Защита по уголовным делам",
    format: "Все стадии процесса",
    description:
      "Срочный выезд на задержание и допрос, работа на следствии и в судах всех инстанций.",
  },
  {
    num: "03",
    title: "Гражданские и арбитражные споры",
    format: "Досудебное и судебное ведение",
    description:
      "Претензии, иски, жалобы, представительство в судах общей юрисдикции и арбитраже.",
  },
  {
    num: "04",
    title: "Сопровождение бизнеса",
    format: "Разовые задачи · абонентский договор",
    description:
      "Проверка договоров, защита при проверках, сопровождение коммерческих споров.",
  },
];

export function ConsultationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left — Intro & 4 formats */}
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">Условия работы</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 leading-[1.12]">
              Форматы работы и стоимость
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-10 max-w-xl">
              Базовые ориентиры утверждены Решением Совета Адвокатской палаты
              Волгоградской области от 01.03.2024. Итоговый гонорар фиксируется
              в письменном соглашении по закону № 63-ФЗ.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {formats.map((item, i) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="border-t border-border pt-4"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span className="font-serif text-xs text-accent tabular-nums">
                      {item.num}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {item.format}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Open price ledger */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Базовые ставки АПВО
                </span>
                <span className="text-[11px] text-muted-foreground tabular-nums">
                  от 01.03.2024
                </span>
              </div>
              <div className="divide-y divide-border">
                {PRICE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="px-6 py-4 flex items-baseline justify-between gap-4 hover:bg-muted/40 transition-colors"
                  >
                    <span className="text-sm text-foreground/90 leading-snug">
                      {item.label}
                    </span>
                    <span className="font-serif font-bold text-base sm:text-lg text-foreground tabular-nums whitespace-nowrap shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="px-6 py-5 border-t border-border bg-muted/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <Link
                  href="/prices"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  Все 8 разделов прейскуранта
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Button asChild size="sm">
                  <Link href="/contacts">Обсудить дело</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
