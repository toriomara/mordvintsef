"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const OFFICE_PHOTOS = [
  {
    src: "/office/office-entrance.webp",
    alt: "Парадный вход в бизнес-центр ВГГС на ул. Коммунистическая, 21 в Волгограде",
    step: "01",
    caption: "Парадный вход в БЦ «ВГГС»",
    subcaption: "ул. Коммунистическая, д. 21",
  },
  {
    src: "/office/office-lobby.webp",
    alt: "Холл первого этажа бизнес-центра ВГГС с зоной ожидания",
    step: "02",
    caption: "Холл первого этажа",
    subcaption: "Зона ожидания и проход к лифтам",
  },
  {
    src: "/office/office-elevator.webp",
    alt: "Лифты слева от рецепшена для подъёма на 5 этаж",
    step: "03",
    caption: "Лифты на 5 этаж",
    subcaption: "Слева от стойки рецепшена",
  },
  {
    src: "/office/office-door.webp",
    alt: "Кабинет 46 — Волгоградская межрайонная коллегия адвокатов, Филиал № 10",
    step: "04",
    caption: "Кабинет № 46",
    subcaption: "Коллегия адвокатов, Филиал № 10",
  },
];

interface OfficeGalleryProps {
  compact?: boolean;
}

export function OfficeGallery({ compact = false }: OfficeGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % OFFICE_PHOTOS.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + OFFICE_PHOTOS.length) % OFFICE_PHOTOS.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? OFFICE_PHOTOS[activeIndex] : null;

  return (
    <section
      className={
        compact
          ? "pb-16"
          : "py-16 border-t border-border bg-background"
      }
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Офис приёма</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Как нас найти
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span>
              БЦ «ВГГС», ул. Коммунистическая, д. 21, 5 этаж, оф. 46
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFICE_PHOTOS.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group text-left border border-border bg-card overflow-hidden hover:border-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-background/85 backdrop-blur-sm border border-border px-2 py-0.5 font-serif text-xs font-semibold text-accent tabular-nums">
                  {photo.step}
                </span>
              </div>
              <div className="p-4">
                <div className="font-medium text-sm text-foreground group-hover:text-accent transition-colors">
                  {photo.caption}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {photo.subcaption}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-sm border border-white/20 hover:border-white/50 transition-colors"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + OFFICE_PHOTOS.length) % OFFICE_PHOTOS.length
              );
            }}
            className="absolute left-3 sm:left-6 text-white/80 hover:text-white p-2 rounded-sm border border-white/20 hover:border-white/50 transition-colors"
            aria-label="Предыдущее фото"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] max-h-[760px]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-4 text-center text-white">
              <div className="font-serif text-lg font-semibold">
                {activePhoto.step}. {activePhoto.caption}
              </div>
              <div className="text-xs text-white/70 mt-1">
                {activePhoto.subcaption}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % OFFICE_PHOTOS.length);
            }}
            className="absolute right-3 sm:right-6 text-white/80 hover:text-white p-2 rounded-sm border border-white/20 hover:border-white/50 transition-colors"
            aria-label="Следующее фото"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
