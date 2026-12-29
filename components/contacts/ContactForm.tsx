'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, CheckCircle } from 'lucide-react'
import { contactSchema, type ContactInput } from '@/schemas/contact'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { reachGoal } from '@/lib/metrika'

export function ContactForm() {
  const { toast } = useToast()
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      consent: false,
      website: '',
    },
  })

  const onSubmit = async (data: ContactInput) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Ошибка отправки')
      }
      reachGoal('form_submit')
      setSubmitted(true)
      reset()
    } catch (err) {
      toast({
        title: 'Ошибка',
        description: err instanceof Error ? err.message : 'Попробуйте ещё раз',
        variant: 'destructive',
      })
    }
  }

  if (submitted) {
    return (
      <div className="border border-border bg-card p-10 md:p-12 text-center">
        <CheckCircle className="w-10 h-10 text-accent mx-auto mb-4" />
        <h3 className="font-serif text-2xl font-bold mb-2">Обращение получено</h3>
        <p className="text-sm text-muted-foreground mb-7 max-w-sm mx-auto leading-relaxed">
          Я свяжусь с вами в ближайшее время — обычно в течение 1–2 рабочих дней.
          Все сообщения конфиденциальны.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Отправить ещё одно
        </Button>
      </div>
    )
  }

  return (
    <div className="border border-border bg-card p-6 sm:p-8 md:p-10">
      <p className="eyebrow mb-2">Запись на приём</p>
      <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-6">
        Написать сообщение
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Имя *
            </Label>
            <Input id="name" placeholder="Ваше имя" className="rounded-sm" {...register('name')} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Телефон
            </Label>
            <Input id="phone" type="tel" placeholder="+7 (999) 000-00-00" className="rounded-sm tabular-nums" {...register('phone')} />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Email *
          </Label>
          <Input id="email" type="email" placeholder="email@example.com" className="rounded-sm" {...register('email')} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="subject" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Тема *
          </Label>
          <Input id="subject" placeholder="Кратко о вопросе" className="rounded-sm" {...register('subject')} />
          {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="message" className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Сообщение *
          </Label>
          <Textarea
            id="message"
            placeholder="Опишите вашу ситуацию..."
            rows={5}
            className="rounded-sm"
            {...register('message')}
          />
          {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
        </div>

        {/* Honeypot field against bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-muted-foreground leading-relaxed">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded-sm border-border accent-accent shrink-0"
              {...register('consent')}
            />
            <span>
              Я соглашаюсь на обработку персональных данных в соответствии с{' '}
              <Link
                href="/privacy"
                target="_blank"
                className="text-accent underline underline-offset-2 hover:text-foreground"
              >
                Политикой конфиденциальности
              </Link>
              .
            </span>
          </label>
          {errors.consent && <p className="text-xs text-destructive">{errors.consent.message}</p>}
        </div>

        <Button type="submit" size="xl" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            'Отправка...'
          ) : (
            <>
              <Send className="mr-2 w-4 h-4" />
              Отправить обращение
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
