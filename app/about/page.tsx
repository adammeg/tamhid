import { Award, CheckCircle, Shield, Target, Users, Workflow } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/animated-counter"

export default function AboutPage() {
  const pillars = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "رؤيتنا",
      desc: "أن نكون الشريك المفضل لتأسيس وتشغيل ونمو الأعمال في المملكة عبر خدمات متكاملة وموثوقة.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "رسالتنا",
      desc: "تمكين رواد الأعمال والمنشآت من التركيز على النمو بينما نتولى الإجراءات الحكومية والمالية والتشغيلية بكفاءة.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "قيمنا",
      desc: "الالتزام، الشفافية، الجودة، سرعة الإنجاز، وخدمة العميل أولاً.",
    },
  ]

  const stats = [
    { value: 1000, suffix: "+", label: "معاملة منجزة" },
    { value: 500, suffix: "+", label: "عميل" },
    { value: 10, suffix: "+", label: "سنوات خبرة" },
  ]

  const process = [
    { title: "استشارة وفهم الاحتياج", desc: "جلسة تعريفية لتحديد الأهداف والمتطلبات." },
    { title: "خطة تنفيذ واضحة", desc: "تجميع الوثائق، تحديد الجهات، والجدول الزمني." },
    { title: "التنفيذ والمتابعة", desc: "إنجاز المعاملات وتحديثات مستمرة حتى الإقفال." },
  ]

  const trust = [
    { title: "التزام بالأنظمة", desc: "امتثال كامل للمتطلبات واللوائح." },
    { title: "شفافية كاملة", desc: "وضوح في الخطوات والرسوم والمواعيد." },
    { title: "جودة وموثوقية", desc: "فريق متخصص وإجراءات دقيقة." },
    { title: "دعم مستمر", desc: "قنوات تواصل ومتابعة لما بعد الخدمة." },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-10 sm:pb-16">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">من نحن</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">عن تمهيد</h1>
            <p className="text-lg text-muted-foreground">
              تمهيد شركة سعودية متخصصة في تقديم خدمات الأعمال المتكاملة: تأسيس الشركات، المعاملات والإجراءات الحكومية،
              الخدمات المالية والمحاسبية، والتصميم والتسويق — نمهد لك الطريق لتبدأ وتنمو بثقة
            </p>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Values */}
      <section className="pb-12 sm:pb-16">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {pillars.map((p, i) => (
              <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-all">
                <CardHeader className="pb-3">
                  <div className="mb-3 inline-flex items-center justify-center p-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600">
                    {p.icon}
                  </div>
                  <CardTitle className="text-xl">{p.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{p.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-12 sm:pb-16">
        <div className="container">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl border bg-background p-6 shadow-sm">
                <div className="text-3xl sm:text-4xl font-bold text-blue-600">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">كيف نعمل؟</h2>
            <p className="text-muted-foreground">خطوات واضحة لضمان سرعة الإنجاز وجودة التنفيذ</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {process.map((step, i) => (
              <Card key={i} className="border-0 shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                    {i + 1}
                  </div>
                  <div className="font-semibold mb-1">{step.title}</div>
                  <div className="text-sm text-muted-foreground">{step.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-12 sm:py-16">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">لماذا يثق بنا عملاؤنا؟</h3>
            <p className="text-muted-foreground">نركز على النتائج ونقدم تجربة واضحة ومريحة من أول خطوة</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trust.map((t, i) => (
              <Card key={i} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 ml-1" />
                    <div>
                      <div className="font-semibold">{t.title}</div>
                      <div className="text-sm text-muted-foreground">{t.desc}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="container text-center">
          <h4 className="text-3xl sm:text-4xl font-bold mb-4">دعنا نمهد لك الطريق</h4>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            تواصل معنا اليوم لبناء خطة تناسب احتياجك والبدء فوراً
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
