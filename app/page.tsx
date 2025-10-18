import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedHero } from "@/components/animated-hero"
import { SakuraPetals } from "@/components/sakura-petals"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Users, Award, Sparkles, ArrowRight, CheckCircle2, Quote } from "lucide-react"

export default function HomePage() {
  return (
    <>
      <SakuraPetals />
      <Header />
      <main>
        <AnimatedHero />

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="text-center mb-12 md:mb-20">
              <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-red-600 mb-4 block">
                Our Services
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance text-gray-900">
                Comprehensive Fertility Care
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
                Our holistic approach combines cutting-edge reproductive technology with personalized, compassionate
                support throughout your entire journey.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                {
                  icon: Heart,
                  title: "IVF Treatment",
                  description:
                    "Advanced in vitro fertilization with industry-leading success rates and personalized protocols",
                },
                {
                  icon: Users,
                  title: "Fertility Assessment",
                  description:
                    "Comprehensive evaluation for both partners using state-of-the-art diagnostic technology",
                },
                {
                  icon: Award,
                  title: "Expert Care",
                  description: "Board-certified reproductive endocrinologists with decades of combined experience",
                },
                {
                  icon: Sparkles,
                  title: "Holistic Support",
                  description:
                    "Emotional counseling, nutritional guidance, and wellness programs throughout your journey",
                },
              ].map((service, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="border-gray-200 hover:border-red-300 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group bg-white h-full">
                    <CardContent className="pt-6 md:pt-8 pb-6 px-4 md:px-6">
                      <div className="w-12 md:w-14 h-12 md:h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="w-6 md:w-7 h-6 md:h-7 text-red-600" />
                      </div>
                      <h3 className="font-semibold text-lg md:text-xl mb-2 md:mb-3 font-serif text-gray-900">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-red-50 relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
              <ScrollReveal className="order-2 lg:order-1">
                <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-red-600 mb-3 md:mb-4 block">
                  Our Philosophy
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-balance leading-tight text-gray-900">
                  Where Science Meets <span className="text-red-600">Serenity</span>
                </h2>
                <div className="space-y-4 md:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
                  <p>
                    At Daimon Fertility, we believe that the path to parenthood should be supported by both advanced
                    medical expertise and a nurturing, peaceful environment that promotes healing and hope.
                  </p>
                  <p>
                    Our clinic embodies the Japanese philosophy of{" "}
                    <em className="text-gray-900 font-medium not-italic">wa</em> (harmony), creating a space where
                    cutting-edge science and ancient wisdom work together to help you achieve your dreams of parenthood.
                  </p>
                  <div className="flex flex-col gap-3 md:gap-4 mt-6 md:mt-8">
                    {[
                      "Personalized treatment plans tailored to your unique needs",
                      "Transparent communication at every step of your journey",
                      "Holistic care addressing physical, emotional, and spiritual wellness",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 md:w-6 h-5 md:h-6 text-red-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm md:text-base text-gray-900">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Button
                  size="lg"
                  className="mt-8 md:mt-10 rounded-full px-6 md:px-8 h-12 md:h-14 group bg-red-600 hover:bg-red-700 text-white text-sm md:text-base"
                >
                  Discover Our Approach
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </ScrollReveal>

              <ScrollReveal className="order-1 lg:order-2">
                <div className="relative h-80 sm:h-96 md:h-[500px] rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-red-100 via-red-50 to-white shadow-2xl">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 md:p-12 text-center">
                    <div className="text-6xl md:text-8xl mb-6 md:mb-8 animate-float-up">🌸</div>
                    <Quote className="w-10 md:w-12 h-10 md:h-12 text-red-200 mb-4 md:mb-6" />
                    <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-snug text-balance mb-3 md:mb-4">
                      "Every journey begins with a single step"
                    </p>
                    <p className="text-sm md:text-lg text-gray-600">— Japanese Proverb</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-50/30 to-transparent"></div>
          <div className="max-w-7xl mx-auto relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { number: "15+", label: "Years of Excellence", sublabel: "Serving families since 2010" },
                { number: "5,000+", label: "Successful Treatments", sublabel: "And counting" },
                { number: "98%", label: "Patient Satisfaction", sublabel: "Rated by our families" },
                { number: "24/7", label: "Support Available", sublabel: "We're always here" },
              ].map((stat, index) => (
                <ScrollReveal key={index} delay={index * 100} className="text-center group">
                  <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-red-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-xs md:text-sm text-gray-600">{stat.sublabel}</div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-red-50">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="text-center mb-12 md:mb-16">
              <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-red-600 mb-3 md:mb-4 block">
                Patient Stories
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance text-gray-900">
                Families We've Helped Create
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
            {
  quote:
    "Daimon Fertility klinikasidagi g‘amxo‘rlik va e’tibor biz kutganimizdan ham yuqori bo‘ldi. Ular orzuyimizni — ota-ona bo‘lishni — ro‘yobga chiqardilar.",
  author: "Dilnoza va Jamshid T.",
  role: "Egizak farzandlar ota-onasi",
},
{
  quote:
    "Birinchi maslahatdan tortib, chaqalog‘imizni quchoqqa olgunimizcha, jamoa bizni samimiyat va tajriba bilan qo‘llab-quvvatlab bordi.",
  author: "Malika L.",
  role: "Baxtli ona",
},
{
  quote:
    "Tinch va qulay muhit, shaxsiy yondashuv tufayli bu murakkab yo‘l osonroq bo‘ldi. Biz abadiy minnatdormiz.",
  author: "Azizbek va Mohira K.",
  role: "Yangi ota-ona",
},
              ].map((testimonial, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="border-gray-200 bg-white hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="pt-6 md:pt-8 pb-6 px-4 md:px-6">
                      <Quote className="w-8 md:w-10 h-8 md:h-10 text-red-200 mb-3 md:mb-4" />
                      <p className="text-sm md:text-base text-gray-900 leading-relaxed mb-4 md:mb-6 text-pretty">
                        "{testimonial.quote}"
                      </p>
                      <div className="border-t border-gray-200 pt-4">
                        <p className="font-semibold text-sm md:text-base text-gray-900">{testimonial.author}</p>
                        <p className="text-xs md:text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance text-gray-900">
              Ready to Start Your Journey?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 md:mb-10 text-pretty leading-relaxed">
              Schedule a consultation with our fertility specialists and take the first step toward building your
              family.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button
                size="lg"
                className="rounded-full text-sm md:text-base px-6 md:px-8 h-12 md:h-14 group shadow-lg bg-red-600 hover:bg-red-700 text-white"
              >
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full text-sm md:text-base px-6 md:px-8 h-12 md:h-14 border-2 bg-white text-gray-900 border-gray-300 hover:bg-gray-50"
              >
                Call Us: (555) 123-4567
              </Button>
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
