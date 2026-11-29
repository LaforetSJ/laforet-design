import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: '사이트 점검 중 | 라포레디자인',
  robots: { index: false, follow: false },
}

export default function MaintenancePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-6 text-center">
      <div className="flex flex-col items-center gap-8 max-w-md">
        <Image
          src="/Laforet_text_logo.png"
          alt="라포레디자인"
          width={200}
          height={60}
          className="h-auto w-[180px] object-contain dark:invert"
          priority
        />

        <div className="h-px w-16 bg-[var(--gold)]" />

        <div className="space-y-3">
          <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground">
            사이트 점검 중입니다
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            더 나은 서비스를 위해 홈페이지를 점검하고 있습니다.
            <br />
            빠른 시간 내에 정상적으로 찾아뵙겠습니다.
          </p>
        </div>

        <div className="h-px w-16 bg-[var(--gold)]" />

        <div className="space-y-1 text-sm text-muted-foreground">
          <p>문의사항은 아래 연락처로 연락 주시기 바랍니다.</p>
          <p className="text-foreground font-medium">
            <a href="tel:010-4901-0314" className="hover:text-[var(--gold)] transition-colors">
              010-4901-0314
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
