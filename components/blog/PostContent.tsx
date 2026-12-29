'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, Phone, ArrowRight, ArrowUpRight } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { SafeHtml } from '@/components/shared/SafeHtml'
import { Button } from '@/components/ui/button'

interface Post {
  id: string
  title: string
  content: string
  publishedAt?: Date | null
  excerpt: string
  coverImage?: string | null
  coverImageCaption?: string | null
}

interface RelatedPost {
  id: string
  title: string
  slug: string
  excerpt: string
  publishedAt?: Date | null
}

interface PostContentProps {
  post: Post
  relatedPosts?: RelatedPost[]
}

function estimateReadTime(content: string): number {
  const wordsPerMinute = 200
  const wordCount = content.replace(/<[^>]+>/g, '').split(/\s+/).length
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute))
}

export function PostContent({ post, relatedPosts = [] }: PostContentProps) {
  const readTime = estimateReadTime(post.content)

  return (
    <article className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em] text-muted-foreground pb-6 mb-8 border-b border-border tabular-nums">
            {post.publishedAt && (
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                {formatDate(post.publishedAt)}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent" />
              {readTime} мин чтения
            </div>
          </div>

          {/* Cover image */}
          {post.coverImage && (
            <figure className="mb-10">
              <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-border bg-muted">
                <Image
                  src={post.coverImage}
                  alt={post.coverImageCaption || post.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              {post.coverImageCaption && (
                <figcaption className="mt-2.5 text-xs text-muted-foreground italic">
                  {post.coverImageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Content */}
          <SafeHtml html={post.content} className="prose-content" />

          {/* Consultation CTA */}
          <div className="mt-14 bg-[#0E1B26] text-white p-7 md:p-10 rounded-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] mb-2">
              Консультация адвоката
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
              Нужна помощь по этой теме?
            </h2>
            <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-xl">
              Разберём вашу ситуацию с учётом актуальной судебной практики и
              подготовим правовую позицию. Обращения защищены адвокатской тайной.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" variant="gold">
                <Link href="/contacts">
                  Записаться на консультацию
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 text-white hover:border-[#C9A96E] hover:text-[#C9A96E] hover:bg-transparent tabular-nums"
              >
                <a href="tel:+79608670139">
                  <Phone className="mr-2 w-4 h-4" />
                  +7 (960) 867-01-39
                </a>
              </Button>
            </div>
          </div>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-14 pt-10 border-t border-border">
              <p className="eyebrow mb-2">Читайте также</p>
              <h2 className="font-serif text-2xl font-bold mb-6">
                Другие статьи блога
              </h2>
              <div className="divide-y divide-border border-t border-border">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.id}
                    href={`/blog/${item.slug}`}
                    className="group py-5 flex items-start justify-between gap-6"
                  >
                    <div>
                      {item.publishedAt && (
                        <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums block mb-1">
                          {formatDate(item.publishedAt)}
                        </span>
                      )}
                      <h3 className="font-serif font-semibold text-lg leading-snug group-hover:text-accent transition-colors mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent shrink-0 mt-1 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
