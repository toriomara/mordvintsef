"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  {
    value: `${new Date().getFullYear() - 2008}+`,
    label: "лет профессиональной адвокатской практики",
  },
  {
    value: "2 000+",
    label: "проведённых дел и консультаций",
  },
  {
    value: "30+",
    label: `доверителей на абонентском обслуживании (${new Date().getFullYear() - 2010}+ лет с частью из них)`,
  },
  {
    value: "98%",
    label: "клиентов возвращаются с новыми задачами или рекомендуют",
  },
];

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-[#0E1B26] text-white py-16 md:py-20 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="py-6 lg:py-2 px-4 lg:px-8 first:pl-0 last:pr-0"
            >
              <div className="font-serif text-4xl md:text-5xl font-bold text-[#C9A96E] tabular-nums mb-3">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-[220px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
