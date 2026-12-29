"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, FileText, X, ZoomIn } from "lucide-react";
import Image from "next/image";

interface Certificate {
  id: string;
  title: string | null;
  fileUrl: string;
  fileType: string;
  order: number;
}

interface CertificatesSliderProps {
  certificates: Certificate[];
}

export function CertificatesSlider({ certificates }: CertificatesSliderProps) {
  const [index, setIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const total = certificates.length;

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const containerWidth = trackRef.current.offsetWidth;
      const count = containerWidth >= 900 ? 3 : containerWidth >= 560 ? 2 : 1;
      setVisibleCount(count);
      setCardWidth(containerWidth / count);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    if (total <= visibleCount || lightboxIdx !== null) return;
    const timer = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxIndex, total, visibleCount, lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((cur) => (cur === null ? null : (cur - 1 + total) % total));
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((cur) => (cur === null ? null : (cur + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, total]);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  if (total === 0) return null;

  const activeCert = lightboxIdx !== null ? certificates[lightboxIdx] : null;

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-1">
              Достижения
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold">
              Грамоты и сертификаты
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              disabled={index === 0}
              aria-label="Предыдущий"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={index >= maxIndex}
              aria-label="Следующий"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={trackRef}>
          <motion.div
            className="flex"
            animate={{ x: cardWidth > 0 ? -index * cardWidth : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {certificates.map((cert, i) => (
              <div
                key={cert.id}
                style={{ minWidth: cardWidth > 0 ? cardWidth : undefined }}
                className="px-3"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border relative select-none bg-white dark:bg-zinc-900 group">
                  {cert.fileType === "pdf" ? (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground hover:text-foreground transition-colors p-6"
                    >
                      <FileText className="w-12 h-12" />
                      <span className="text-sm text-center font-medium">
                        {cert.title || "Сертификат"}
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(i)}
                      aria-label={`Открыть ${cert.title || `грамоту ${i + 1}`}`}
                      className="relative w-full h-full block cursor-zoom-in"
                    >
                      <Image
                        src={cert.fileUrl}
                        alt={cert.title || `Грамота ${i + 1}`}
                        fill
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                      />
                      <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Закрыть"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((cur) =>
                      cur === null ? null : (cur - 1 + total) % total
                    );
                  }}
                  aria-label="Предыдущий"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((cur) =>
                      cur === null ? null : (cur + 1) % total
                    );
                  }}
                  aria-label="Следующий"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[88vh] flex flex-col items-center"
            >
              <div className="relative w-full h-[78vh]">
                <Image
                  src={activeCert.fileUrl}
                  alt={activeCert.title || "Грамота"}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
              {activeCert.title && (
                <p className="mt-3 text-sm text-white/90 text-center">
                  {activeCert.title}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
