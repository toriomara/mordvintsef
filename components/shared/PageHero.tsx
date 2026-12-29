'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeroProps {
  title: string
  subtitle?: string
  eyebrow?: string
  breadcrumbs?: Breadcrumb[]
}

function buildBreadcrumbSchema(breadcrumbs: Breadcrumb[]) {
  const items = [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: APP_URL },
    ...breadcrumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name: crumb.label,
      ...(crumb.href ? { item: `${APP_URL}${crumb.href}` } : {}),
    })),
  ]
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  })
}

export function PageHero({ title, subtitle, eyebrow, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-card border-b border-border pt-10 pb-10 md:pt-14 md:pb-12">
      <div className="container mx-auto px-4">
        {breadcrumbs && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: buildBreadcrumbSchema(breadcrumbs) }}
          />
        )}

        {breadcrumbs && (
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Главная
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 opacity-50" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-accent transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground/80 line-clamp-1">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-4xl">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-[1.12] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted-foreground text-base md:text-lg mt-4 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
