"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUpRight, Building2, FileBadge } from "lucide-react";
import { OfficeGallery } from "@/components/shared/OfficeGallery";
import { AboutIntroSection } from "@/components/about/AboutIntroSection";
import { MissionSection } from "@/components/about/MissionSection";
import { HowIWorkSection } from "@/components/about/HowIWorkSection";
import { CertificatesSlider } from "@/components/about/CertificatesSlider";
import { ReviewsSlider } from "@/components/about/ReviewsSlider";

interface AboutData {
  name: string;
  title: string;
  bio: string;
  photo?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  education?: unknown;
  certificates?: unknown;
  experience?: unknown;
}

interface CertificateItem {
  id: string;
  title: string | null;
  fileUrl: string;
  fileType: string;
  order: number;
}

interface AboutContentProps {
  about: AboutData | null;
  certificates?: CertificateItem[];
}

export function AboutContent({ about, certificates = [] }: AboutContentProps) {
  if (!about) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Информация пока не добавлена
      </div>
    );
  }

  const education =
    (about.education as Array<{
      year: string;
      institution: string;
      degree: string;
    }>) || [];
  const certsMeta =
    (about.certificates as Array<{
      year: string;
      title: string;
      issuer: string;
    }>) || [];
  const experience =
    (about.experience as Array<{
      period: string;
      position: string;
      description: string;
    }>) || [];

  return (
    <>
      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Top editorial profile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-border">
            <div className="lg:col-span-4">
              <div className="relative max-w-xs mx-auto lg:mx-0">
                <div className="absolute -top-2.5 -left-2.5 w-16 h-16 border-t-2 border-l-2 border-accent pointer-events-none" />
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-border bg-gradient-to-br from-[#0E1B26] via-[#1A2B3C] to-[#0E1B26]">
                  {about.photo ? (
                    <Image
                      src={about.photo}
                      alt={about.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 320px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <>
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,_rgba(201,169,110,0.20),_transparent_65%)]" />
                      <Image
                        src="/advokat-portrait.png"
                        alt={about.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 320px"
                        className="object-contain object-bottom pt-5 px-2"
                      />
                    </>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border space-y-3 text-sm max-w-xs mx-auto lg:mx-0">
                {about.phone && (
                  <a
                    href={`tel:${about.phone}`}
                    className="flex items-center gap-3 font-medium tabular-nums hover:text-accent transition-colors"
                  >
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    {about.phone}
                  </a>
                )}
                {about.email && (
                  <a
                    href={`mailto:${about.email}`}
                    className="flex items-center gap-3 hover:text-accent transition-colors"
                  >
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    {about.email}
                  </a>
                )}
                {about.address && (
                  <div className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{about.address}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="eyebrow mb-3">Реестровый № 34/1803 · АП Волгоградской области</p>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-3 leading-[1.1]">
                {about.name}
              </h2>
              <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground mb-8">
                {about.title}
              </p>
              <p className="text-foreground/85 leading-[1.85] text-base md:text-lg whitespace-pre-line max-w-3xl">
                {about.bio}
              </p>

              {/* Placeholders for missing credentials & office photo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                <div className="border border-border bg-card/50 p-5 flex items-start gap-3">
                  <FileBadge className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground block mb-1">
                      Адвокатское удостоверение
                    </span>
                    <span className="text-sm text-foreground/90 tabular-nums">
                      № 1954 от 04.06.2010 г.
                    </span>
                  </div>
                </div>
                <div className="border border-border bg-card/50 p-5 flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground block mb-1">
                      Коллегия адвокатов
                    </span>
                    <span className="text-sm text-foreground/90">
                      Волгоградская межрайонная коллегия адвокатов, Филиал № 10 · БЦ «ВГГС», оф. 46
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education, Certificates, Experience — Clean hairline sections */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14">
            {education.length > 0 && (
              <div className="lg:col-span-6">
                <p className="eyebrow mb-2">Академическая база</p>
                <h3 className="font-serif text-2xl font-bold mb-6">Образование</h3>
                <div className="border-t border-border divide-y divide-border">
                  {education.map((item, i) => (
                    <div key={i} className="py-4 flex gap-5">
                      <div className="font-serif text-sm font-bold text-accent w-12 shrink-0 tabular-nums pt-0.5">
                        {item.year}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-foreground">{item.degree}</div>
                        <div className="text-xs text-muted-foreground mt-1">{item.institution}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certsMeta.length > 0 && (
              <div className="lg:col-span-6">
                <p className="eyebrow mb-2">Квалификация</p>
                <h3 className="font-serif text-2xl font-bold mb-6">Награды и сертификаты</h3>
                <div className="border-t border-border divide-y divide-border">
                  {certsMeta.map((item, i) => (
                    <div key={i} className="py-4 flex gap-5">
                      <div className="font-serif text-sm font-bold text-accent w-12 shrink-0 tabular-nums pt-0.5">
                        {item.year}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-foreground">{item.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{item.issuer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {experience.length > 0 && (
              <div className="lg:col-span-12 pt-6">
                <p className="eyebrow mb-2">Профессиональный путь</p>
                <h3 className="font-serif text-2xl font-bold mb-6">Опыт работы</h3>
                <div className="border-t border-border divide-y divide-border">
                  {experience.map((item, i) => (
                    <div key={i} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8">
                      <div className="md:col-span-3 font-serif text-sm text-accent tabular-nums">
                        {item.period}
                      </div>
                      <div className="md:col-span-9">
                        <div className="font-semibold text-base text-foreground mb-1">
                          {item.position}
                        </div>
                        <div className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <AboutIntroSection />
      <MissionSection />
      <HowIWorkSection />

      {/* Harant.ru profile */}
      <section className="py-14 bg-card border-t border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-2">Независимый профиль</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
                Профиль на Harant.ru
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                Подтверждённый статус адвоката, рейтинг и независимые отзывы
                доверителей на всероссийской юридической площадке.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href="https://harant.ru/lawyers/volgograd/mordvinczev-roman-fedorovich/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-accent border border-border hover:border-accent px-6 py-3.5 rounded-sm transition-colors"
              >
                Перейти на Harant.ru
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <OfficeGallery />
      <CertificatesSlider certificates={certificates} />
      <ReviewsSlider />
    </>
  );
}
