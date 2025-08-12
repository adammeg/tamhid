import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-10 sm:pb-16">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white bg-gradient-to-r from-blue-600 to-blue-700 text-sm mb-4">
              تواصل معنا
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">يسعدنا تواصلك</h1>
            <p className="text-lg text-muted-foreground">
              فريق تمهيد جاهز لمساعدتك والإجابة على استفساراتك حول الخدمات والإجراءات
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-12 sm:pb-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">أرسل لنا رسالة</CardTitle>
                  <CardDescription>املأ النموذج وسنعود إليك قريباً</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="اسمك الكامل"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني *</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="you@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">رقم الهاتف *</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="+966 5X XXX XXXX"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">نوع الخدمة</label>
                      <select className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                        <option value="">اختر الخدمة</option>
                        <option value="company-formation">تأسيس الشركات</option>
                        <option value="government-procedures">المعاملات الحكومية</option>
                        <option value="financial">الخدمات المالية والمحاسبية</option>
                        <option value="marketing">التصميم والتسويق</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">الرسالة *</label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="اكتب رسالتك أو استفسارك هنا..."
                      required
                    ></textarea>
                  </div>

                  <Button className="w-full bg-primary hover:bg-blue-700 text-white py-3">إرسال</Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">معلومات التواصل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">الهاتف الموحد</div>
                      <div className="text-muted-foreground">920009191</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">البريد الإلكتروني</div>
                      <div className="text-muted-foreground">info@tamhid.sa</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">العنوان</div>
                      <div className="text-muted-foreground">الرياض — المملكة العربية السعودية</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-700">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">ساعات العمل</div>
                      <div className="text-muted-foreground">الأحد — الخميس: 9:00 ص — 5:00 م</div>
                    </div>
                  </div>

                  <div className="pt-2 flex gap-3">
                    <Button className="flex-1 bg-primary hover:bg-blue-700 text-white">اتصل الآن</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">راسلنا</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">موقعنا</CardTitle>
                </CardHeader>
                <CardContent>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.4747401178365!2d46.643323375369434!3d24.81343347796009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2ee5607782b7a1%3A0xaceaaed597693c3!2sTamhid!5e0!3m2!1sfr!2stn!4v1755023155549!5m2!1sfr!2stn"
                    width="100%"
                    height="290"
                    style={{ border: 0, borderRadius: '0.75rem', width: '100%' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Tamhid Location"
                  ></iframe>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
