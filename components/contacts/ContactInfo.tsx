"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp, FaVk } from "react-icons/fa";

const contacts = [
  {
    icon: Phone,
    label: "Телефон",
    value: "+7 (960) 867-01-39",
    href: "tel:+79608670139",
    desc: "Пн–Пт: 9:00–19:00 · Сб: 10:00–15:00",
  },
  {
    icon: Mail,
    label: "Электронная почта",
    value: "r.mordvintseff@yandex.ru",
    href: "mailto:r.mordvintseff@yandex.ru",
    desc: "Ответ в течение 24 часов",
  },
  {
    icon: MapPin,
    label: "Адрес офиса",
    value: "400005, г. Волгоград, ул. Коммунистическая, д. 21, оф. 46",
    href: null,
    desc: "Приём по предварительной записи",
  },
  {
    icon: Clock,
    label: "Режим работы",
    value: "Пн–Пт: 9:00–19:00 · Сб: 10:00–15:00",
    href: null,
    desc: "Срочный выезд по уголовным делам — по согласованию",
  },
];

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-2">Прямая связь</p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
          Контактная информация
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Приём осуществляется по предварительной записи. Связаться можно по
          телефону, в мессенджерах или через форму на этой странице.
        </p>
      </div>

      <div className="border-t border-border divide-y divide-border">
        {contacts.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="py-4 flex items-start gap-4">
              <Icon className="w-4 h-4 text-accent shrink-0 mt-1" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-1">
                  {item.label}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-medium text-base text-foreground tabular-nums hover:text-accent transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-medium text-base text-foreground">
                    {item.value}
                  </div>
                )}
                <div className="text-xs text-muted-foreground mt-1">{item.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Price hint */}
      <div className="border-t border-b border-border py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="text-sm">
          <span className="text-muted-foreground">Первичная устная консультация — </span>
          <span className="font-serif font-bold text-foreground tabular-nums">от 3 000 ₽</span>
        </div>
        <Link
          href="/prices"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-foreground inline-flex items-center gap-1 shrink-0 transition-colors"
        >
          Весь прейскурант
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Messengers */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-3">
          Мессенджеры и соцсети
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://telegram.me/advocatemrf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-border bg-card text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            <FaTelegramPlane className="w-4 h-4 text-accent" />
            Telegram
          </a>
          <a
            href="https://wa.me/79608670139"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-border bg-card text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            <FaWhatsapp className="w-4 h-4 text-accent" />
            WhatsApp
          </a>
          <a
            href="https://vk.com/id125353967"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-border bg-card text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            <FaVk className="w-4 h-4 text-accent" />
            ВКонтакте
          </a>
        </div>
      </div>

      {/* Directions */}
      <div className="border border-border bg-card/40 p-5 text-xs text-muted-foreground leading-relaxed">
        <span className="font-semibold text-foreground uppercase tracking-[0.14em] block mb-1.5">
          Как пройти
        </span>
        <span className="text-sm text-foreground/90">
          Парадный вход в БЦ «ВГГС», лифт слева от рецепшена, 5 этаж, кабинет № 46
        </span>
      </div>
    </div>
  );
}
