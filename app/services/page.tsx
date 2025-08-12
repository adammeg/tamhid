import { Building2, CheckCircle, FileText, Palette, TrendingUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServicesPage() {
  const coreServices = [
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "تأسيس الشركات",
      description:
        "نقوم بتأسيس شركتك بجميع أنواعها وتسجيلها لدى الجهات الرسمية، مع تجهيز عقود التأسيس وفتح الحسابات البنكية وإصدار السجلات والتراخيص اللازمة.",
      features: ["تسجيل السجل التجاري", "توثيق العقود", "فتح الحسابات البنكية", "الحصول على التراخيص"],
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "المعاملات والإجراءات الحكومية",
      description:
        "إنجاز معاملاتك الحكومية بسرعة وكفاءة مع متابعة الطلبات لدى الجهات ذات العلاقة: وزارة التجارة، وزارة الموارد البشرية، التأمينات، البلدية وغيرها.",
      features: ["إصدار وتجديد الرخص", "خدمات البلدية والبلديات", "التأمينات والزكاة والضريبة", "مراسلات الجهات"] ,
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "الخدمات المالية والمحاسبية",
      description:
        "إدارة مالية متكاملة تشمل مسك الدفاتر، التقارير المالية، إعداد الإقرارات والزكاة والضريبة، والامتثال للأنظمة.",
      features: ["المحاسبة ومسك الدفاتر", "التقارير والقوائم", "الزكاة والضريبة", "إدارة الرواتب"],
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "التصميم والتسويق",
      description:
        "نصمم الهوية البصرية وننفذ حملات تسويق رقمية تدعم ظهور علامتك التجارية وتزيد من تفاعل العملاء.",
      features: ["هوية وشعارات", "تصميم رقمي ومطبوع", "إدارة وسائل التواصل", "حملات إعلانية"],
      color: "from-blue-600 to-indigo-600",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      {/* Hero */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white bg-gradient-to-r from-blue-600 to-blue-700 text-sm mb-4">
              خدمات تمهيد
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">خدماتنا</h1>
            <p className="text-lg text-muted-foreground">
              حلول متكاملة لتأسيس وتشغيل ونمو أعمالك: من تأسيس الشركة وإنجاز المعاملات الحكومية إلى الإدارة المالية والتسويق
            </p>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="pb-12 sm:pb-20">
        <div className="container">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
            {coreServices.map((service, idx) => (
              <Card key={idx} className="border-0 shadow-lg hover:shadow-xl transition-all">
                <CardHeader className="pb-3">
                  <div className={`mb-3 inline-flex items-center justify-center p-3 rounded-xl text-white bg-gradient-to-r ${service.color}`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {service.features.map((f, i) => (
                      <div key={i} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-blue-600 ml-2" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3">
                    <Button className="bg-primary hover:bg-blue-700 text-white">اطلب الخدمة</Button>
                    <Button variant="outline" className="bg-transparent">المزيد من التفاصيل</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Tamhid */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">لماذا تمهيد؟</h2>
            <p className="text-muted-foreground">
              فريق متخصص، التزام بالأنظمة، وسرعة في الإنجاز مع تجربة واضحة وشفافة من البداية إلى النهاية
            </p>
          </div>
          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {["خبرة عملية", "إنجاز سريع", "التزام وشفافية", "حلول متكاملة"].map((item, i) => (
              <Card key={i} className="border-0 shadow-md">
                <CardContent className="p-6 text-center text-sm text-muted-foreground">
                  {item}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="container text-center">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">جاهز نبدأ؟</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            تواصل معنا الآن لبدء إجراءات خدمتك بكل سهولة وسرعة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-blue-700 text-white">احجز استشارة مجانية</Button>
            <Button size="lg" variant="outline" className="bg-transparent">تواصل معنا</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
