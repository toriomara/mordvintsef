import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp, FaVk } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#0E1B26] text-[#E8E4DC] border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/logo/logo-white.svg"
                alt="Адвокат Мордвинцев Р.Ф."
                width={185}
              />
            </Link>
            <a
              className="flex items-start gap-1.5 text-xs text-white/65 hover:text-[#C9A96E] transition-colors leading-relaxed"
              href="https://www.apvo-volgograd.ru/lawyer-list/register-lawyers/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                Регистрационный № 34/1803 в Едином государственном реестре адвокатов
                (АП Волгоградской области)
                <ArrowUpRight className="inline w-3.5 h-3.5 ml-1 -mt-0.5 text-[#C9A96E]/80" />
              </span>
            </a>
            <p className="text-xs text-white/50 leading-relaxed max-w-sm">
              Деятельность осуществляется на основании Федерального закона от
              31 мая 2002&nbsp;г. №&nbsp;63-ФЗ «Об адвокатской деятельности и
              адвокатуре в Российской Федерации».
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
              Разделы
            </h4>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
              <Link className="hover:text-white transition-colors" href="/services">
                Услуги
              </Link>
              <Link className="hover:text-white transition-colors" href="/prices">
                Стоимость
              </Link>
              <Link className="hover:text-white transition-colors" href="/about">
                Об адвокате
              </Link>
              <Link className="hover:text-white transition-colors" href="/cases">
                Судебные дела
              </Link>
              <Link className="hover:text-white transition-colors" href="/practice">
                Направления
              </Link>
              <Link className="hover:text-white transition-colors" href="/blog">
                Блог
              </Link>
              <Link className="hover:text-white transition-colors" href="/contacts">
                Контакты
              </Link>
              <Link className="hover:text-white transition-colors" href="/privacy">
                Политика ПДн
              </Link>
            </nav>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
              Контакты
            </h4>
            <div className="space-y-3 text-sm text-white/75">
              <a
                href="tel:+79608670139"
                className="flex items-center gap-2.5 font-medium text-white tabular-nums hover:text-[#C9A96E] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#C9A96E]" />
                +7 (960) 867-01-39
              </a>
              <a
                href="mailto:r.mordvintseff@yandex.ru"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#C9A96E]" />
                r.mordvintseff@yandex.ru
              </a>
              <div className="flex items-start gap-2.5 text-white/65">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#C9A96E]" />
                <span className="leading-snug">
                  400005, г. Волгоград,
                  <br />
                  ул. Коммунистическая, д. 21, оф. 46
                </span>
              </div>
            </div>
          </div>

          {/* Messengers & Action */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
              Консультация
            </h4>
            <Link
              href="/contacts"
              className="inline-flex items-center justify-center w-full h-10 rounded-sm bg-[#C9A96E] text-[#0E1B26] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D4B882] transition-colors"
            >
              Записаться
            </Link>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://telegram.me/advocatemrf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-[#C9A96E] hover:border-[#C9A96E]/50 transition-colors"
                aria-label="Telegram"
              >
                <FaTelegramPlane size={16} />
              </a>
              <a
                href="https://wa.me/79608670139"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-[#C9A96E] hover:border-[#C9A96E]/50 transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href="https://vk.com/id125353967"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-[#C9A96E] hover:border-[#C9A96E]/50 transition-colors"
                aria-label="ВКонтакте"
              >
                <FaVk size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-white/45">
          <div>
            © {new Date().getFullYear()} Адвокат Мордвинцев Роман Фёдорович. Все права защищены.
          </div>
          <div>
            Разработка:{" "}
            <a
              href="https://t.me/toriomara"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#C9A96E] transition-colors"
            >
              Владимир Будкевич
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
