import type { Metadata } from 'next'
import { Tajawal } from 'next/font/google'
import './globals.css'

import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'تمهيد | Tamhid',
  description: 'تمهيد: شريكك الموثوق لتأسيس وتشغيل الأعمال في السعودية. خدمات تأسيس الشركات، الإجراءات الحكومية، المالية، التصميم والتسويق.',

}

const tajawal = Tajawal({
  weight: ['400', '500', '700', '800'],
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${tajawal.variable} min-h-screen bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
        <Script id="chatbase-init" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `
(function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="F5fwXXWx_creGBPBUnfWc";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();
          `
        }} />
      </body>
    </html>
  )
}
