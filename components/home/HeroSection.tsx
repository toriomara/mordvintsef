"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: "easeOut" },
  }),
};

const YEARS = new Date().getFullYear() - 2008;

export function HeroSection() {
  return (
    <section className="relative bg-[#0E1B26] text-[#EDE9E0] overflow-hidden -mt-16 md:-mt-20 pt-24 md:pt-28">
      {/* Subtle architectural gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,_rgba(201,169,110,0.12),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end min-h-[calc(100svh-7rem)] lg:min-h-[680px]">
          {/* Left — Editorial copy */}
          <div className="lg:col-span-7 pb-6 lg:pb-16">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-6"
            >
              <span>Адвокат · Волгоград</span>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="text-white/65">Реестровый № 34/1803</span>
            </motion.div>

            <motion.h1
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold leading-[1.06] tracking-tight text-white mb-6"
            >
              <span className="block">Мордвинцев</span>
              <span className="block">Роман Фёдорович</span>
              <span className="block mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal italic text-[#C9A96E]">
                Адвокат в Волгограде · защита с 2008 года
              </span>
            </motion.h1>

            <motion.p
              custom={0.16}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-9"
            >
              Профессиональная защита по уголовным делам, представительство в
              гражданских, арбитражных и административных спорах в Волгограде и
              Волгоградской области.
            </motion.p>

            <motion.div
              custom={0.24}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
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
            </motion.div>

            {/* Bottom facts strip */}
            <motion.div
              custom={0.32}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-12 pt-6 border-t border-white/12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl"
            >
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {YEARS}+
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-white/55 mt-1">
                  лет практики
                </div>
              </div>
              <div className="border-l border-white/12 pl-4 sm:pl-8">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  24/7
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-white/55 mt-1">
                  срочный выезд
                </div>
              </div>
              <div className="border-l border-white/12 pl-4 sm:pl-8">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  2 000+
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-white/55 mt-1">
                  проведённых дел
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Portrait */}
          <motion.div
            custom={0.18}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-5 flex justify-center lg:justify-end self-end"
          >
            <div className="relative w-full max-w-[440px] lg:max-w-[540px]">
              <Image
                src="/advokat-portrait.png"
                alt="Адвокат Мордвинцев Роман Фёдорович"
                width={701}
                height={809}
                priority
                className="w-full h-auto max-h-[520px] lg:max-h-[660px] object-contain object-bottom select-none pointer-events-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
