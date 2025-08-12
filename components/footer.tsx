import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="text-2xl font-bold">تمهيد</div>
            <p className="text-sm text-muted-foreground">
              شريكك الموثوق لتأسيس وتشغيل الأعمال في السعودية.
            </p>
          </div>

          <div>
            <div className="font-semibold mb-3">روابط</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-primary">الرئيسية</Link></li>
              <li><Link href="/about" className="hover:text-primary">من نحن</Link></li>
              <li><Link href="/services" className="hover:text-primary">الخدمات</Link></li>
              <li><Link href="/programs" className="hover:text-primary">البرامج</Link></li>
              <li><Link href="/contact" className="hover:text-primary">تواصل</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-3">التواصل</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>الرياض، المملكة العربية السعودية</li>
              <li>+966 11 123 4567</li>
              <li>info@tamhid.sa</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-3">تابعنا</div>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary">X</Link>
              <Link href="#" className="hover:text-primary">LinkedIn</Link>
              <Link href="#" className="hover:text-primary">Instagram</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t text-xs text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} تمهيد. جميع الحقوق محفوظة.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">الشروط</Link>
            <Link href="#" className="hover:text-primary">الخصوصية</Link>
          </div>
        </div>
      </div>
    </footer>
  )
} 