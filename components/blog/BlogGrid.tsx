'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { formatDate, cn } from '@/lib/utils'
import { FILTER_LABELS, POST_CATEGORIES } from '@/lib/post-categories'

interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage?: string | null
  category?: string | null
  publishedAt?: Date | null
}

interface BlogGridProps {
  posts: Post[]
}

export function BlogGrid({ posts }: BlogGridProps) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all' ? posts : posts.filter((p) => p.category === activeFilter)

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Underline filters */}
        <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-border mb-10">
          {FILTER_LABELS.map(({ key, label }) => {
            const isActive = activeFilter === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={cn(
                  'relative pb-3 text-sm font-medium transition-colors whitespace-nowrap',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-accent" />
                )}
              </button>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">
            Публикации в этой категории пока не добавлены
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
              >
                <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                  <div className="relative aspect-[16/10] bg-muted overflow-hidden rounded-sm mb-4 border border-border">
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Статья
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2.5">
                    {post.category &&
                      POST_CATEGORIES[post.category as keyof typeof POST_CATEGORIES] && (
                        <span className="text-accent font-semibold">
                          {POST_CATEGORIES[post.category as keyof typeof POST_CATEGORIES]}
                        </span>
                      )}
                    {post.publishedAt && (
                      <span className="tabular-nums">{formatDate(post.publishedAt)}</span>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-xl leading-snug mb-2.5 text-foreground group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/80 group-hover:text-accent inline-flex items-center gap-1 transition-colors pt-2 border-t border-border">
                    Читать статью
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
