"use client"

import { useEffect, useState } from "react"
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle,
  FileText,
  Palette,
  Phone,
  TrendingUp,
  Users,
  Zap,
  MapPin,
  Mail,
  Clock,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedCounter } from "@/components/animated-counter"

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
    <div className="min-h-screen bg-background text-foreground">

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-indigo-300/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8 text-center lg:text-right animate-fade-in-up">
              <div className="space-y-6">
                <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0 inline-flex items-center gap-2 px-4 py-2">
                   تمهيد تُسهّل لك الطريق
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent block">
                    ننجز معاملاتك
                  </span>
                  <span className="text-foreground block mt-2">ونؤسس شركتك</span>
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent block mt-2">
                    بنجاح
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  من خلال فريق محترف وخدمات متكاملة تشمل الإجراءات الحكومية، الخدمات المالية، التصميم، والتسويق
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/servives">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-emerald-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group px-8 py-4 text-lg"
                  >
                  اكتشف خدماتنا الآن
                  <ArrowRight className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-2 hover:bg-accent/50 transition-all duration-300 bg-transparent px-8 py-4 text-lg">
                    احجز استشارة مجانية
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-border/50">
                {[
                  { number: 1000, suffix: "+", label: "شركة تم تأسيسها" },
                  { number: 500, suffix: "+", label: "عميل راضي" },
                  { number: 98, suffix: "%", label: "نسبة النجاح" },
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-right order-first lg:order-last">
              <div className="relative max-w-lg mx-auto">
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-full border-2 border-blue-200 dark:border-blue-800 animate-ping"></div>
                <div className="absolute inset-4 rounded-full border-2 border-blue-200/70 dark:border-blue-800/70 animate-ping delay-75"></div>
                <div className="absolute inset-8 rounded-full border-2 border-blue-200/60 dark:border-blue-800/60 animate-ping delay-150"></div>

                {/* Main content */}
                <div className="relative bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border">
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    {[
                      {
                        icon: <Building2 className="h-6 w-6 sm:h-8 sm:w-8" />,
                        title: "تأسيس الشركات",
                        color: "from-emerald-500 to-emerald-600",
                      },
                      {
                        icon: <FileText className="h-6 w-6 sm:h-8 sm:w-8" />,
                        title: "الإجراءات الحكومية",
                        color: "from-emerald-500 to-emerald-600",
                      },
                      {
                        icon: <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8" />,
                        title: "الخدمات المالية",
                        color: "from-emerald-500 to-emerald-600",
                      },
                      {
                        icon: <Palette className="h-6 w-6 sm:h-8 sm:w-8" />,
                        title: "التصميم والتسويق",
                        color: "from-emerald-500 to-emerald-600",
                      },
                    ].map((service, index) => (
                      <div
                        key={index}
                        className="group p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white dark:from-slate-700 dark:to-slate-800 hover:shadow-lg transition-all duration-300 cursor-pointer"
                      >
                        <div
                          className={`p-2 sm:p-3 rounded-xl bg-gradient-to-r ${service.color} text-white mb-2 sm:mb-3 group-hover:scale-110 transition-transform`}
                        >
                          {service.icon}
                        </div>
                        <h3 className="font-semibold text-xs sm:text-sm text-center">{service.title}</h3>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24 bg-accent/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-0">من نحن</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
                شريكك الموثوق
              </span>{" "}
              في رحلة النجاح
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              نحن فريق من الخبراء المتخصصين في مساعدة رواد الأعمال على تحويل أفكارهم إلى واقع من خلال خدمات متكاملة
              ومبتكرة
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: <Award className="h-10 w-10 sm:h-12 sm:w-12" />,
                title: "خبرة متميزة",
                description: "أكثر من 10 سنوات من الخبرة في مجال تأسيس وتطوير الأعمال",
                color: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <Users className="h-10 w-10 sm:h-12 sm:w-12" />,
                title: "فريق محترف",
                description: "فريق متخصص من الخبراء في مختلف المجالات القانونية والمالية والتسويقية",
                color: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <Zap className="h-10 w-10 sm:h-12 sm:w-12" />,
                title: "حلول سريعة",
                description: "نقدم حلول سريعة وفعالة لجميع احتياجات عملك مع ضمان الجودة",
                color: "from-emerald-500 to-emerald-600",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 hover:-translate-y-2"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto mb-4 p-3 sm:p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-white group-hover:scale-110 transition-transform duration-300 w-fit`}
                  >
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg sm:text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-0">خدماتنا</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
                خدمات متكاملة
              </span>{" "}
              لنجاح أعمالك
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              نقدم مجموعة شاملة من الخدمات المتخصصة لمساعدتك في جميع مراحل تأسيس وتطوير شركتك
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: <Building2 className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "تأسيس الشركات",
                description: "خدمات تأسيس الشركات بجميع أنواعها مع الحصول على جميع التراخيص المطلوبة",
                features: ["تسجيل الشركة", "الحصول على التراخيص", "فتح الحسابات البنكية", "الاستشارات القانونية"],
                color: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <FileText className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "الإجراءات الحكومية",
                description: "إنجاز جميع الإجراءات الحكومية والرسمية بسرعة ودقة عالية",
                features: ["التراخيص التجارية", "تراخيص البلدية", "شهادات المطابقة", "التأمينات الاجتماعية"],
                color: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "الخدمات المالية",
                description: "خدمات مالية ومحاسبية شاملة لإدارة أموال شركتك بكفاءة",
                features: ["المحاسبة والدفاتر", "الإقرارات الضريبية", "التخطيط المالي", "التدقيق المالي"],
                color: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <Palette className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "التصميم والتسويق",
                description: "خدمات تصميم الهوية البصرية والتسويق الرقمي لشركتك",
                features: ["تصميم الشعار", "الهوية البصرية", "التسويق الرقمي", "إدارة وسائل التواصل"],
                color: "from-emerald-500 to-emerald-600",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 hover:-translate-y-2 overflow-hidden"
              >
                <div className={`h-1 bg-gradient-to-r ${service.color}`}></div>
                <CardHeader className="pb-4 p-4 sm:p-6">
                  <div
                    className={`mb-3 sm:mb-4 p-2 sm:p-3 rounded-xl bg-gradient-to-r ${service.color} text-white group-hover:scale-110 transition-transform duration-300 w-fit`}
                  >
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-4 sm:p-6 pt-0">
                  <CardDescription className="leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-xs sm:text-sm text-muted-foreground">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button
                    className={`w-full bg-primary hover:bg-emerald-700 text-white border-0 mt-4 text-sm sm:text-base`}
                  >
                    اطلب الخدمة
                    <ChevronRight className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section
        id="platform"
        className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-slate-900 dark:to-slate-800"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 sm:space-y-8 animate-fade-in-up order-2 lg:order-1">
              <div className="space-y-4 sm:space-y-6">
                <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">منصة تمهيد</Badge>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent block">
                    منصة رقمية متطورة
                  </span>
                  <span className="block mt-2">لإدارة أعمالك</span>
                </h2>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  منصة شاملة تتيح لك متابعة جميع خدماتك وطلباتك في مكان واحد، مع إمكانية التواصل المباشر مع فريق الخبراء
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[
                  "متابعة حالة الطلبات في الوقت الفعلي",
                  "تحميل المستندات والوثائق بسهولة",
                  "التواصل المباشر مع فريق الدعم",
                  "تقارير مفصلة عن تقدم الخدمات",
                  "إشعارات فورية لجميع التحديثات",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 group">
                    <div className="p-1 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 flex-shrink-0">
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <span className="group-hover:text-primary transition-colors text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-primary hover:bg-emerald-700 text-white border-0 shadow-lg px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg">
                ادخل إلى المنصة
                <ArrowRight className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>

            <div className="relative animate-fade-in-right order-1 lg:order-2">
              <div className="relative bg-gradient-to-br from-white to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-lg mx-auto">
                <div className="space-y-4 sm:space-y-6">
                  {/* Mock dashboard interface */}
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-base sm:text-lg">لوحة التحكم</h3>
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { label: "الطلبات النشطة", value: "12", color: "from-emerald-500 to-emerald-600" },
                      { label: "الطلبات المكتملة", value: "45", color: "from-emerald-500 to-emerald-600" },
                    ].map((stat, index) => (
                      <div key={index} className={`p-3 sm:p-4 rounded-xl bg-gradient-to-r ${stat.color} text-white`}>
                        <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                        <div className="text-xs sm:text-sm opacity-90">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm sm:text-base">آخر التحديثات</h4>
                    {[
                      { title: "تم الموافقة على الترخيص التجاري", time: "منذ ساعتين", status: "completed" },
                      { title: "جاري مراجعة المستندات", time: "منذ 4 ساعات", status: "pending" },
                      { title: "تم إنشاء الحساب البنكي", time: "أمس", status: "completed" },
                    ].map((update, index) => (
                      <div key={index} className="flex items-center space-x-3 p-2 sm:p-3 rounded-lg bg-accent/50">
                        <div
                          className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full flex-shrink-0 ${update.status === "completed" ? "bg-emerald-500" : "bg-yellow-500"}`}
                        ></div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs sm:text-sm font-medium truncate">{update.title}</div>
                          <div className="text-xs text-muted-foreground">{update.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-0">تواصل معنا</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
                ابدأ رحلتك
              </span>{" "}
              معنا اليوم
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              تواصل معنا للحصول على استشارة مجانية وابدأ في تحويل فكرتك إلى واقع
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="text-xl sm:text-2xl">أرسل لنا رسالة</CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="اسمك الكامل"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني *</label>
                      <input
                        type="email"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">رقم الهاتف *</label>
                      <input
                        type="tel"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="+966 5X XXX XXXX"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">نوع الخدمة</label>
                      <select className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base">
                        <option value="">اختر الخدمة</option>
                        <option value="company-formation">تأسيس الشركات</option>
                        <option value="government-procedures">الإجراءات الحكومية</option>
                        <option value="financial-services">الخدمات المالية</option>
                        <option value="design-marketing">التصميم والتسويق</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">الرسالة *</label>
                    <textarea
                      rows={4}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="اكتب رسالتك أو استفسارك هنا..."
                      required
                    ></textarea>
                  </div>

                  <Button className="w-full bg-primary hover:bg-emerald-700 text-white border-0 py-2 sm:py-3 text-sm sm:text-base">
                    إرسال الرسالة
                    <ArrowRight className="mr-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {[
                {
                  icon: <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "العنوان",
                  content: "الرياض، المملكة العربية السعودية",
                  color: "from-emerald-500 to-emerald-600",
                },
                {
                  icon: <Phone className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "الهاتف",
                  content: "+966 11 123 4567",
                  color: "from-emerald-500 to-emerald-600",
                },
                {
                  icon: <Mail className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "البريد الإلكتروني",
                  content: "info@tamhid.sa",
                  color: "from-emerald-500 to-emerald-600",
                },
                {
                  icon: <Clock className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "ساعات العمل",
                  content: "الأحد - الخميس: 8:00 ص - 6:00 م",
                  color: "from-emerald-500 to-emerald-600",
                },
              ].map((contact, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div
                        className={`p-2 sm:p-3 rounded-xl bg-gradient-to-r ${contact.color} text-white group-hover:scale-110 transition-transform flex-shrink-0`}
                      >
                        {contact.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold mb-1 text-sm sm:text-base">{contact.title}</h4>
                        <p className="text-muted-foreground text-xs sm:text-sm break-words">{contact.content}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer removed: using global Footer from layout */}

    </div>
    </>
  )
}
