"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const YEARS = new Date().getFullYear() - 2008;

export function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-accent pointer-events-none" />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-gradient-to-br from-[#0E1B26] via-[#1A2B3C] to-[#0E1B26] border border-border">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,_rgba(201,169,110,0.20),_transparent_65%)]" />
                <Image
                  src="/advokat-portrait.png"
                  alt="Адвокат Мордвинцев Роман Фёдорович"
                  fill
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="object-contain object-bottom pt-6 px-2"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-2 border-r-2 border-accent pointer-events-none" />
            </div>
          </motion.div>

          {/* Editorial copy */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="eyebrow mb-3">Об адвокате</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-3 leading-[1.1]">
              Мордвинцев Роман Фёдорович
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-7">
              Филиал № 10 Волгоградской межрайонной коллегии адвокатов · № 34/1803
            </p>

            <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-2xl">
              Более {YEARS} лет практики в области уголовного, гражданского,
              арбитражного и административного права. Представляю интересы
              доверителей в правоохранительных органах и судах всех инстанций —
              от мирового судьи до Верховного Суда РФ.
            </p>

            {/* Clear placeholder for personal quote / credo */}
            <blockquote className="border-l-2 border-accent pl-5 py-1 my-7 max-w-2xl">
              <p className="font-serif italic text-lg text-foreground/85 leading-relaxed">
                «Закон даёт инструменты — моя задача превратить их в реальный результат для доверителя.»
              </p>
              <footer className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mt-2">
                Р. Ф. Мордвинцев
              </footer>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-t border-b border-border mb-8 text-sm">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                  Образование
                </div>
                <div className="text-foreground/90">
                  Высшее юридическое (2004), магистратура юрфака ВолГУ (2013)
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                  Награды
                </div>
                <div className="text-foreground/90">
                  Грамота АП Волгоградской области (2014), почётная грамота коллегии (2023)
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="text-sm font-medium text-foreground hover:text-accent inline-flex items-center gap-1.5 border-b border-foreground/30 hover:border-accent pb-1 transition-colors"
            >
              Полная биография, дипломы и сертификаты
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
