import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Footer from '../../src/components/layout/footer'
import Header from './_layout/header'
import QueryProvider from './_layout/query-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'UMCine',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="flex min-h-screen flex-col bg-[#f6f7f9] font-umcine leading-[normal] text-[#111] [&>main]:flex-1">
          <QueryProvider>
            <Header />
            {children}
          </QueryProvider>
          <Footer />
        </div>
      </body>
    </html>
  )
}
