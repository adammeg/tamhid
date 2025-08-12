"use client"

import { useEffect, useState } from "react"
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle,
  ChevronLeft,
  Clock,
  ChevronRight,
  Leaf,
  Target,
  Sprout,
  TrendingUp,
  Star,
  FileText,
  Palette,
  Phone,
  Users,
  Zap,
  MapPin,
  Mail,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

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
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/why-us.png"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-brand-gold/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8 text-center lg:text-right animate-fade-in-up">
              <div className="space-y-6">
                <Badge className="bg-primary text-primary-foreground border-0 inline-flex items-center gap-2 px-4 py-2">
                   ✨ تمهيد تُسهّل لك الطريق
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent block">
                    ننجز معاملاتك
                  </span>
                  <span className="text-foreground block mt-2">ونؤسس شركتك</span>
                  <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent block mt-2">
                    بنجاح
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  من خلال فريق محترف وخدمات متكاملة تشمل الإجراءات الحكومية، الخدمات المالية، التصميم، والتسويق
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/services">
                <Button
                  size="lg"
                    className="bg-primary hover:opacity-90 text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-all duration-300 group px-8 py-4 text-lg"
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
                    <div className="text-2xl sm:text-3xl font-bold text-primary">
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-right order-first lg:order-last">
              <div className="relative max-w-lg mx-auto">
                <Image
                  src="/home-slider-2.jpg"
                  alt="Tamhid services overview"
                  width={800}
                  height={800}
                  className="rounded-3xl shadow-2xl border w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24 relative">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/why-us.png"
            alt="About background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-white/90 dark:bg-slate-900/90"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-primary text-primary-foreground border-0">من نحن</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent">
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
                color: "from-primary to-primary",
              },
              {
                icon: <Users className="h-10 w-10 sm:h-12 sm:w-12" />,
                title: "فريق محترف",
                description: "فريق متخصص من الخبراء في مختلف المجالات القانونية والمالية والتسويقية",
                color: "from-primary to-primary",
              },
              {
                icon: <Zap className="h-10 w-10 sm:h-12 sm:w-12" />,
                title: "حلول سريعة",
                description: "نقدم حلول سريعة وفعالة لجميع احتياجات عملك مع ضمان الجودة",
                color: "from-primary to-primary",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 hover:-translate-y-2"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto mb-4 p-3 sm:p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-primary-foreground group-hover:scale-110 transition-transform duration-300 w-fit`}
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

      {/* Vision 2030 & Sustainability Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-primary/10 to-secondary/20 dark:from-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-primary text-primary-foreground border-0">رؤية 2030</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent">
                شريكك في تحقيق
              </span>{" "}
              رؤية المملكة 2030
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              نؤمن بقوة برؤية المملكة العربية السعودية 2030 ونساهم في تحقيق أهدافها من خلال دعم ريادة الأعمال والابتكار والاستدامة
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div className="space-y-6 animate-fade-in-up">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                  دعم الاستدامة والابتكار
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  نلتزم بدعم المشاريع المستدامة والابتكارية التي تساهم في تحقيق أهداف رؤية 2030، مع التركيز على:
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: <Leaf className="h-6 w-6" />,
                    title: "الاستدامة البيئية",
                    description: "دعم المشاريع الخضراء والمستدامة التي تحافظ على البيئة"
                  },
                  {
                    icon: <Zap className="h-6 w-6" />,
                    title: "الابتكار التكنولوجي",
                    description: "تطوير حلول تقنية مبتكرة تساهم في التحول الرقمي"
                  },
                  {
                    icon: <Users className="h-6 w-6" />,
                    title: "ريادة الأعمال",
                    description: "تمكين الشباب السعودي من إنشاء مشاريعهم الخاصة"
                  },
                  {
                    icon: <Target className="h-6 w-6" />,
                    title: "التنويع الاقتصادي",
                    description: "دعم المشاريع التي تساهم في تنويع مصادر الدخل الوطني"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-sm sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-right">
              <div className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-primary to-primary rounded-full flex items-center justify-center">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">أهداف رؤية 2030</h4>
                    <p className="text-muted-foreground">نساهم في تحقيقها</p>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { goal: "اقتصاد مزدهر", progress: 85, color: "from-primary to-primary" },
                      { goal: "مجتمع حيوي", progress: 78, color: "from-brand-gold to-brand-gold" },
                      { goal: "وطن طموح", progress: 92, color: "from-primary to-primary" }
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.goal}</span>
                          <span className="text-muted-foreground">{item.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full bg-gradient-to-r ${item.color}`}
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Incubation & Acceleration Program */}
          <div className="text-center mb-12 animate-fade-in-up">
            <Badge className="mb-4 bg-brand-gold text-white border-0">برنامج الحاضنة والمُسرع</Badge>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-brand-gold to-brand-gold bg-clip-text text-transparent">
                برنامج تمهيد
              </span>{" "}
              للحاضنة والمُسرع
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              نعمل على بناء برنامج شامل للحاضنة والمُسرع لمساعدة الشركات الناشئة على النمو والتطور في السوق السعودي
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: <Sprout className="h-8 w-8" />,
                title: "مرحلة الحاضنة",
                description: "دعم الشركات الناشئة في مراحل التأسيس الأولى مع توفير الموارد والاستشارات اللازمة",
                features: ["تطوير نموذج العمل", "الاستشارات القانونية", "التوجيه والإرشاد", "الموارد الأساسية"],
                color: "from-primary to-primary"
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: "مرحلة المُسرع",
                description: "تسريع نمو الشركات القائمة ومساعدتها على التوسع والوصول للأسواق الجديدة",
                features: ["توسيع الأعمال", "الوصول للأسواق", "التمويل والاستثمار", "الشبكات والشراكات"],
                color: "from-brand-gold to-brand-gold"
              },
              {
                icon: <Star className="h-8 w-8" />,
                title: "مرحلة النضج",
                description: "دعم الشركات الناضجة في تحقيق الاستدامة والمنافسة العالمية",
                features: ["الاستدامة", "المنافسة العالمية", "الابتكار المستمر", "التوسع الدولي"],
                color: "from-primary to-primary"
              }
            ].map((program, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 hover:-translate-y-2"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto mb-4 p-4 rounded-2xl bg-gradient-to-r ${program.color} text-white group-hover:scale-110 transition-transform duration-300 w-fit`}
                  >
                    {program.icon}
                  </div>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-center leading-relaxed">
                    {program.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-brand-gold mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button
                    className={`w-full bg-gradient-to-r ${program.color} hover:opacity-90 text-white border-0 mt-4`}
                  >
                    انضم للبرنامج
                    <ArrowRight className="mr-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up">
            <Button size="lg" className="bg-primary hover:opacity-90 text-primary-foreground border-0 shadow-lg px-8 py-4 text-lg">
              اكتشف المزيد عن برنامجنا
              <ArrowRight className="mr-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <Badge className="mb-4 bg-primary text-primary-foreground border-0">خدماتنا</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent">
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
                color: "from-primary to-primary",
              },
              {
                icon: <FileText className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "الإجراءات الحكومية",
                description: "إنجاز جميع الإجراءات الحكومية والرسمية بسرعة ودقة عالية",
                features: ["التراخيص التجارية", "تراخيص البلدية", "شهادات المطابقة", "التأمينات الاجتماعية"],
                color: "from-primary to-primary",
              },
              {
                icon: <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "الخدمات المالية",
                description: "خدمات مالية ومحاسبية شاملة لإدارة أموال شركتك بكفاءة",
                features: ["المحاسبة والدفاتر", "الإقرارات الضريبية", "التخطيط المالي", "التدقيق المالي"],
                color: "from-primary to-primary",
              },
              {
                icon: <Palette className="h-6 w-6 sm:h-8 sm:w-8" />,
                title: "التصميم والتسويق",
                description: "خدمات تصميم الهوية البصرية والتسويق الرقمي لشركتك",
                features: ["تصميم الشعار", "الهوية البصرية", "التسويق الرقمي", "إدارة وسائل التواصل"],
                color: "from-primary to-primary",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 hover:-translate-y-2 overflow-hidden"
              >
                <div className={`h-1 bg-gradient-to-r ${service.color}`}></div>
                <CardHeader className="pb-4 p-4 sm:p-6">
                  <div
                    className={`mb-3 sm:mb-4 p-2 sm:p-3 rounded-xl bg-gradient-to-r ${service.color} text-primary-foreground group-hover:scale-110 transition-transform duration-300 w-fit`}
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
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-brand-gold mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button
                    className={`w-full bg-primary hover:opacity-90 text-primary-foreground border-0 mt-4 text-sm sm:text-base`}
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
        className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-secondary to-secondary dark:from-slate-900 dark:to-slate-800"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 sm:space-y-8 animate-fade-in-up order-2 lg:order-1">
              <div className="space-y-4 sm:space-y-6">
                <Badge className="bg-primary text-primary-foreground border-0">منصة تمهيد</Badge>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent block">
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
                    <div className="p-1 rounded-full bg-primary flex-shrink-0">
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <span className="group-hover:text-primary transition-colors text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-primary hover:opacity-90 text-primary-foreground border-0 shadow-lg px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg">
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
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-gold rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { label: "الطلبات النشطة", value: "12", color: "from-primary to-primary" },
                      { label: "الطلبات المكتملة", value: "45", color: "from-primary to-primary" },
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
                          className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full flex-shrink-0 ${update.status === "completed" ? "bg-primary" : "bg-brand-gold"}`}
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
            <Badge className="mb-4 bg-primary text-primary-foreground border-0">تواصل معنا</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent">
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
                        placeholder="you@email.com"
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

                  <Button className="w-full bg-primary hover:opacity-90 text-primary-foreground border-0 py-2 sm:py-3 text-sm sm:text-base">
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
                  color: "from-primary to-primary",
                },
                {
                  icon: <Phone className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "الهاتف",
                  content: "+966 11 123 4567",
                  color: "from-primary to-primary",
                },
                {
                  icon: <Mail className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "البريد الإلكتروني",
                  content: "info@tamhid.sa",
                  color: "from-primary to-primary",
                },
                {
                  icon: <Clock className="h-5 w-5 sm:h-6 sm:w-6" />,
                  title: "ساعات العمل",
                  content: "الأحد - الخميس: 8:00 ص - 6:00 م",
                  color: "from-primary to-primary",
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
