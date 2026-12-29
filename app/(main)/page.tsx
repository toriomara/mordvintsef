import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { AboutPreview } from '@/components/home/AboutPreview'
import { StatsSection } from '@/components/home/StatsSection'
import { TrustSection } from '@/components/home/TrustSection'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { CasesSection } from '@/components/home/CasesSection'
import { TestimonialsSlider } from '@/components/home/TestimonialsSlider'
import { ConsultationSection } from '@/components/home/ConsultationSection'
import { FaqSection } from '@/components/home/FaqSection'
import { CtaSection } from '@/components/home/CtaSection'

const YEARS_OF_PRACTICE = new Date().getFullYear() - 2008

export const metadata: Metadata = {
  title: {
    absolute: 'Адвокат Мордвинцев Р.Ф. — Квалифицированная юридическая помощь в Волгограде',
  },
  description: `Опытный адвокат в Волгограде (реестровый № 34/1803). Уголовные дела, гражданские и административные споры, защита бизнеса. Более ${YEARS_OF_PRACTICE} лет практики. Запишитесь на консультацию.`,
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <StatsSection />
      <TrustSection />
      <CasesSection />
      <AboutPreview />
      <ReviewsSection />
      <TestimonialsSlider />
      <ConsultationSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
