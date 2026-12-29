const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
const YEARS = new Date().getFullYear() - 2008

const schema = {
  '@context': 'https://schema.org',
  '@type': ['LegalService', 'LocalBusiness'],
  name: 'Адвокат Мордвинцев Роман Фёдорович',
  description: `Профессиональная юридическая помощь по уголовным, гражданским и административным делам. Более ${YEARS} лет успешной практики.`,
  url: APP_URL,
  telephone: '+79608670139',
  email: 'r.mordvintseff@yandex.ru',
  image: `${APP_URL}/og-image.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Коммунистическая, д. 21, оф. 46',
    postalCode: '400005',
    addressLocality: 'Волгоград',
    addressRegion: 'Волгоградская область',
    addressCountry: 'RU',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '15:00',
    },
  ],
  areaServed: {
    '@type': 'City',
    name: 'Волгоград',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Юридические услуги (ставки Совета АПВО от 01.03.2024)',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Устная консультация адвоката' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 3000,
          priceCurrency: 'RUB',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Представительство в районном суде (гражданские дела)' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 40000,
          priceCurrency: 'RUB',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Арбитражное судопроизводство' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 60000,
          priceCurrency: 'RUB',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Участие в досудебном производстве по уголовным делам' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 50000,
          priceCurrency: 'RUB',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Защита по уголовным делам в районном суде' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 60000,
          priceCurrency: 'RUB',
        },
      },
    ],
  },
  identifier: '34/1803',
  sameAs: [
    'https://yandex.ru/maps/org/advokat_mordvintsev_r_f_/149778884753/',
    'https://2gis.ru/volgograd/firm/70000001050244313/',
    'https://harant.ru/lawyers/volgograd/mordvinczev-roman-fedorovich/',
    'https://9111.ru/advokat-5262423/',
    'https://vk.com/id125353967',
  ],
  knowsAbout: [
    'Уголовное право',
    'Гражданское право',
    'Административное право',
    'Семейное право',
    'Трудовое право',
  ],
  founder: {
    '@type': 'Person',
    name: 'Мордвинцев Роман Фёдорович',
    jobTitle: 'Адвокат',
  },
}

export function LegalServiceSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
