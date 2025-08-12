import { Building2, Calendar, Car, CheckCircle, Clock, Coffee, CreditCard, DoorOpen, MapPin, MonitorSmartphone, Users, Wifi } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ProgramsPage() {
  const features = [
    { icon: <DoorOpen className="h-5 w-5" />, title: "مكاتب خاصة", desc: "خصوصية كاملة ومساحات مغلقة تساعدك على الإنتاجية" },
    { icon: <Users className="h-5 w-5" />, title: "مساحات مشتركة", desc: "مكاتب عمل مشتركة مرنة لرواد الأعمال والفرق الصغيرة" },
    { icon: <Calendar className="h-5 w-5" />, title: "غرف اجتماعات", desc: "قاعات مجهزة بالكامل للاجتماعات والعروض" },
    { icon: <Building2 className="h-5 w-5" />, title: "قاعات فعاليات", desc: "مساحات جلسات وورش عمل وفعاليات مصغّرة" },
  ]

  const amenities = [
    { icon: <Wifi className="h-5 w-5" />, label: "إنترنت فايبر عالي السرعة" },
    { icon: <Coffee className="h-5 w-5" />, label: "مشروبات وقهوة طوال اليوم" },
    { icon: <MonitorSmartphone className="h-5 w-5" />, label: "شاشات عرض وتجهيزات" },
    { icon: <CreditCard className="h-5 w-5" />, label: "خيارات دفع مرنة" },
    { icon: <Car className="h-5 w-5" />, label: "مواقف سيارات" },
    { icon: <Clock className="h-5 w-5" />, label: "ساعات ممتدة 24/7 لبعض الباقات" },
  ]

  const plans = [
    {
      title: "زيارة يومية",
      price: "من 79 ريال/اليوم",
      desc: "وصول لمساحات العمل المشتركة طوال اليوم",
      items: ["إنترنت عالي السرعة", "مشروبات وقهوة", "وصول لمناطق الاستراحة"],
      highlight: false,
    },
    {
      title: "مكتب مشترك شهري",
      price: "من 699 ريال/الشهر",
      desc: "مكتب ثابت في المساحة المشتركة مع خزنة شخصية",
      items: ["إنترنت فايبر", "طباعة محدودة", "خصومات غرف الاجتماعات"],
      highlight: true,
    },
    {
      title: "مكتب خاص شهري",
      price: "من 2,900 ريال/الشهر",
      desc: "مكتب مغلق لفريقك مع إمكانية التوسّع",
      items: ["خصوصية كاملة", "عنوان بريدي", "وصول 24/7"],
      highlight: false,
    },
    {
      title: "غرفة اجتماعات بالساعة",
      price: "من 79 ريال/الساعة",
      desc: "قاعات اجتماعات مجهزة للفرق والعروض",
      items: ["شاشة عرض", "اتصال مرئي", "مشروبات"] ,
      highlight: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-12 sm:pb-16">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">Tamhid Space</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">مساحات عمل تمهيد</h1>
            <p className="text-lg text-muted-foreground">
              مساحات مرنة ومجهزة بالكامل لرواد الأعمال والفرق — اختر بين المكاتب الخاصة، المكاتب المشتركة، غرف الاجتماعات، أو القاعات
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-12 sm:pb-16">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((f, i) => (
              <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="mb-3 inline-flex items-center justify-center p-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600">
                    {f.icon}
                  </div>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
                  </div>
                </div>
      </section>

      {/* Plans */}
      <section className="pb-12 sm:pb-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">الباقات والأسعار</h2>
            <p className="text-muted-foreground">خطط مرنة تناسب احتياجك — ادفع يومي، شهري، أو بالساعة</p>
                    </div>
          <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-6 sm:gap-8">
            {plans.map((p, idx) => (
              <Card key={idx} className={`border-0 shadow-lg hover:shadow-xl transition-all ${p.highlight ? "ring-2 ring-primary" : ""}`}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl">{p.title}</CardTitle>
                  <div className="text-2xl font-bold text-blue-600">{p.price}</div>
                  <CardDescription>{p.desc}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {p.items.map((item, i) => (
                    <div key={i} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-blue-600 ml-2" />
                      {item}
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button className="w-full bg-primary hover:bg-blue-700 text-white">احجز الآن</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">الخدمات والمزايا</h3>
              <p className="text-muted-foreground mb-6">كل ما تحتاجه لبيئة عمل منتجة ومريحة</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {amenities.map((a, i) => (
                  <div key={i} className="flex items-center text-sm text-muted-foreground">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-700 mr-3">
                      {a.icon}
                    </div>
                    {a.label}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-3">
                <Button className="bg-primary hover:bg-blue-700 text-white">احجز مساحة الآن</Button>
                <Button variant="outline" className="bg-transparent">تواصل معنا</Button>
              </div>
            </div>
            <Card className="border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="h-5 w-5 text-blue-600 ml-1" />
                  <div>
                    <div className="font-semibold">الموقع</div>
                    <div className="text-sm text-muted-foreground">الرياض — حي الأعمال</div>
                  </div>
                </div>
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
          <div className="text-xs text-muted-foreground mt-4 text-center">
            قد تختلف الأسعار بحسب الفرع والتوافر — للمزيد يُرجى التواصل معنا
          </div>
        </div>
      </section>

      {/* Reference link (hidden visually) */}
      <div className="sr-only">
        <Link href="https://tamhid.sa/tamhidspace">tamhid.sa/tamhidspace</Link>
      </div>
    </div>
  )
}
