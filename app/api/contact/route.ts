import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { contactSchema } from '@/schemas/contact'
import { sendContactEmail } from '@/lib/mail'
import { logger } from '@/lib/logger'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitMap = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (rateLimitMap.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent)
    return true
  }
  recent.push(now)
  rateLimitMap.set(ip, recent)
  return false
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Слишком много обращений. Попробуйте повторить через несколько минут.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Honeypot check: silently accept spam bots without saving or emailing
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
    }

    const { name, email, phone, subject, message } = parsed.data

    // Save to database
    await prisma.contactMessage.create({
      data: { name, email, phone: phone || null, subject, message },
    })

    // Send email notification (non-blocking)
    sendContactEmail({ name, email, phone, subject, message }).catch((err) => {
      logger.error('Failed to send contact email', err)
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    logger.error('POST /api/contact error', error)
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
  }
}
