import type { Metadata } from 'next'
import { PageHero } from '@/components/shared/PageHero'
import { PricesContent } from '@/components/prices/PricesContent'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  title: 'Стоимость услуг адвоката в Волгограде — цены 2024',
  description:
    'Актуальный прейскурант на услуги адвоката в Волгограде по решению Совета АПВО от 01.03.2024: консультация от 3 000 ₽, гражданские дела от 30 000 ₽, уголовная защита от 50 000 ₽.',
  alternates: { canonical: `${APP_URL}/prices` },
  openGraph: {
    title: 'Стоимость услуг адвоката в Волгограде — цены 2024',
    description:
      'Минимальные ставки вознаграждения адвоката по решению Совета АП Волгоградской области от 01.03.2024.',
    url: `${APP_URL}/prices`,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function PricesPage() {
  return (
    <>
      <PageHero
        title="Стоимость юридических услуг"
        subtitle="Рекомендации Совета Адвокатской палаты Волгоградской области от 01.03.2024"
        breadcrumbs={[{ label: 'Стоимость' }]}
      />
      <PricesContent />
    </>
  )
}
