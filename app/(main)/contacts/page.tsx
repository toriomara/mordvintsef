import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contacts/ContactForm";
import { ContactInfo } from "@/components/contacts/ContactInfo";
import { OfficeGallery } from "@/components/shared/OfficeGallery";

export const metadata: Metadata = {
  title: "Контакты — Записаться на консультацию",
  description:
    "Свяжитесь с адвокатом Мордвинцевым Р.Ф. Запишитесь на консультацию по телефону или через форму обратной связи.",
};

export default function ContactsPage() {
  return (
    <>
      <PageHero
        title="Контакты"
        subtitle="Запишитесь на консультацию"
        breadcrumbs={[{ label: "Контакты" }]}
      />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      <OfficeGallery compact />

      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
            <iframe
              title="Офис адвоката Мордвинцева Р.Ф. на Яндекс.Картах"
              className="w-full h-[320px] md:h-[420px] lg:h-[480px]"
              src="https://yandex.ru/map-widget/v1/?ll=44.524044%2C48.716364&z=16&pt=44.524044,48.716364,pm2rdm"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
