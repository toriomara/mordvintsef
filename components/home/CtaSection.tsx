"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="bg-[#0E1B26] text-white py-20 md:py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.12),_transparent_60%)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-4">
            Конфиденциальная консультация
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] mb-5">
            Разберём вашу ситуацию и наметим стратегию защиты
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-9 max-w-xl mx-auto">
            Приём в офисе в центре Волгограда (ул. Коммунистическая, д. 21, оф. 46)
            либо дистанционно по предварительной записи.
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
      </div>
    </section>
  );
}
