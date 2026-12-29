import { MainLayout } from '@/components/layout/MainLayout'
import { LegalServiceSchema } from '@/components/seo/LegalServiceSchema'
import { FloatingContactButton } from '@/components/layout/FloatingContactButton'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LegalServiceSchema />
      <MainLayout>{children}</MainLayout>
      <FloatingContactButton />
    </>
  )
}
