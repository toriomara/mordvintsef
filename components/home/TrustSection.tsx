"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const principles = [
  { num: "01", title: "Индивидуальный подход", text: "Каждое дело изучается с нуля — без шаблонных ходатайств и формальных отписок." },
  { num: "02", title: "Честная оценка перспектив", text: "Заранее обозначаю реальные риски и не даю необоснованных обещаний." },
  { num: "03", title: "Адвокатская тайна", text: "Абсолютная конфиденциальность сведений в соответствии со ст. 8 закона № 63-ФЗ." },
  { num: "04", title: "Фокус на доказательствах", text: "Детальная работа с протоколами, экспертизами и актуальной судебной практикой." },
  { num: "05", title: "Прозрачная коммуникация", text: "Вы всегда понимаете текущий этап дела, следующие шаги и согласованный гонорар." },
];

export function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="eyebrow mb-3">Принципы работы</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-[1.15] mb-6">
              Почему доверители выбирают личную защиту, а не поток
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base border-l-2 border-accent pl-5">
              Ко мне обращаются, когда важны не громкие обещания, а выверенная
              правовая позиция, хладнокровие в суде и ответственность за каждое
              принятое решение.
            </p>
          </motion.div>

          <div className="lg:col-span-7 border-t border-border">
            {principles.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.08 + i * 0.06 }}
                className="grid grid-cols-12 gap-4 py-5 border-b border-border"
              >
                <span className="col-span-2 sm:col-span-1 font-serif text-sm text-accent tabular-nums pt-0.5">
                  {item.num}
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="font-serif text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
