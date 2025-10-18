"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Award, Users, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <SakuraPetals />
      <Header />
      <main className="pt-24 overflow-hidden">

        {/* ===== HERO ===== */}
        <section className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-rose-100 via-white to-rose-50 overflow-hidden">
          <div className="absolute inset-0 bg-[url('/patterns/sakura-pattern.svg')] bg-cover opacity-10" />
          <div className="absolute -top-20 -right-32 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-20" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-200 blur-3xl opacity-20 rounded-full" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <ScrollReveal>
              <h1 className="font-serif text-6xl md:text-7xl font-bold text-gray-900 mb-6">
                About <span className="text-rose-600">Daimon</span> Fertility
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                More than a clinic — a place where hope takes form, and families begin their stories.
              </p>
            </ScrollReveal>
          </div>

          {/* Floating animated placeholders */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full shadow-lg border-4 border-white flex items-center justify-center text-xs font-semibold text-gray-600 bg-gradient-to-br from-rose-100 to-white animate-float-slow ${
                i % 2 === 0 ? "w-24 h-24" : "w-32 h-32"
              }`}
              style={{
                top: `${20 + i * 10}%`,
                left: i % 2 === 0 ? `${10 + i * 12}%` : "auto",
                right: i % 2 === 0 ? "auto" : `${15 + i * 10}%`,
                animationDelay: `${i * 2}s`,
              }}
            >
              <span>Happy Family’s Photo</span>
            </div>
          ))}
        </section>

        {/* ===== STORY ===== */}
        <section className="py-28 px-6 lg:px-8 bg-white relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-50 via-white to-transparent opacity-60" />
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <ScrollReveal>
              <div>
                <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Since our founding, Daimon Fertility has been guided by a belief that science is most powerful when paired with compassion. 
                  Each family that walks through our doors becomes part of our story — one of trust, resilience, and new beginnings.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Inspired by Japanese philosophy, our spaces reflect harmony and renewal, fostering calm during life’s most emotional chapters.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="relative h-[450px] rounded-[2rem] overflow-hidden bg-gradient-to-tr from-rose-100 via-white to-rose-50 shadow-xl flex items-center justify-center">
                <div className="absolute inset-0 backdrop-blur-[2px]" />
                <div className="relative text-center">
                  <div className="text-8xl mb-4 animate-pulse">🌸</div>
                  <p className="font-serif text-xl text-gray-700">
                    Healing begins with hope.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ===== VALUES ===== */}
        <section className="py-28 px-6 lg:px-8 bg-gradient-to-b from-rose-50 via-white to-rose-100">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <ScrollReveal>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Compassion, precision, and harmony guide every moment of care — making every success story possible.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Heart, title: "Compassion", text: "We care deeply and treat every journey as unique." },
              { icon: Award, title: "Excellence", text: "Our technology and skill reflect global standards in fertility medicine." },
              { icon: Users, title: "Partnership", text: "We build lasting trust with every patient, step by step." },
              { icon: Sparkles, title: "Harmony", text: "We balance science with soul, medicine with mindfulness." },
            ].map((v, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <Card className="border-none bg-white/70 backdrop-blur-md shadow-lg hover:shadow-rose-200 hover:-translate-y-2 transition-all duration-300 rounded-3xl p-6">
                  <CardContent className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-pink-50 mb-4">
                      <v.icon className="w-8 h-8 text-rose-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-3">
                      {v.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{v.text}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ===== SUCCESS STORIES PLACEHOLDERS ===== */}
        <section className="py-28 px-6 lg:px-8 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-rose-50 via-white to-transparent opacity-70" />
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <ScrollReveal>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">
                Families We’ve Helped
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-12">
                Each smile tells a story — of strength, care, and dreams realized.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 flex items-center justify-center bg-gradient-to-br from-rose-100 to-white h-56">
                    <span className="text-sm font-medium text-gray-700">Happy Family’s Photo</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                      <p className="text-white text-xs italic">“Our miracle arrived.”</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ACCREDITATIONS ===== */}
        <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-rose-50 to-white text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-10">
              Accreditations & Memberships
            </h2>
          </ScrollReveal>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Japanese Society of Fertility",
              "American Society for Reproductive Medicine",
              "European Society of Human Reproduction",
              "College of American Pathologists",
            ].map((a, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-rose-200 transition-all duration-300 border border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
