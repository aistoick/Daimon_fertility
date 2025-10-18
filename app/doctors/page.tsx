"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { useRef, useEffect, useState } from "react"

const doctors = [
  {
    name: "Dr. Izzatilla Jumaev",
    title: "Medical Director",
    specialty: "Reproductive Endocrinology",
    experience: "35+ years",
    education: "Tokyo Medical University, Harvard Medical School",
   
    image: "/images/doctors/doctor1.jpg",
  },
  {
    name: "Dr. Name Placeholder",
    title: "Position Title",
    specialty: "Specialization",
    experience: "Years of Experience",
    education: "University Name, Medical School",

    image: "/images/doctors/template1.jpg",
  },
  {
    name: "Dr. Name Placeholder",
    title: "Position Title",
    specialty: "Specialization",
    experience: "Years of Experience",
    education: "University Name, Medical School",

    image: "/images/doctors/template2.jpg",
  },
  {
    name: "Dr. Name Placeholder",
    title: "Position Title",
    specialty: "Specialization",
    experience: "Years of Experience",
    education: "University Name, Medical School",

    image: "/images/doctors/template3.jpg",
  },
    {
    name: "Dr. Name Placeholder",
    title: "Position Title",
    specialty: "Specialization",
    experience: "Years of Experience",
    education: "University Name, Medical School",

    image: "/images/doctors/template3.jpg",
  },
]

export default function DoctorsPage() {
  const { language } = useLanguage()
  const t = translations[language].doctors
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (!scrollRef.current || isHovered) return
      const scroll = scrollRef.current
      const maxScroll = scroll.scrollWidth - scroll.clientWidth
      const next = scroll.scrollLeft + 400
      if (next >= maxScroll - 10) {
        scroll.scrollTo({ left: 0, behavior: "smooth" })
      } else {
        scroll.scrollBy({ left: 400, behavior: "smooth" })
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [isHovered])

  return (
    <>
      <SakuraPetals />
      <Header />

      <main className="pt-24 overflow-hidden">
        {/* ===== HERO ===== */}
        <section className="relative py-28 px-6 lg:px-8 bg-gradient-to-b from-rose-50 via-white to-rose-100 overflow-hidden">
          <div className="absolute -top-20 -right-40 w-[600px] h-[600px] bg-rose-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-200 rounded-full blur-3xl opacity-30" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <ScrollReveal>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                Meet Our <span className="text-rose-600">Expert Team</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                A team of internationally recognized doctors dedicated to helping families grow with compassion and precision.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ===== DOCTOR SLIDER ===== */}
        <section className="relative py-20 bg-white px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto relative">
            <ScrollReveal>
              <div className="flex justify-between items-center mb-10 sm:mb-14">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">{t.title}</h2>
                <div className="hidden sm:flex gap-3">
                  <button
                    onClick={() => scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" })}
                    className="p-3 rounded-full bg-rose-50 hover:bg-rose-100 transition-all shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-rose-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    onClick={() => scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" })}
                    className="p-3 rounded-full bg-rose-50 hover:bg-rose-100 transition-all shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-rose-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <div
              ref={scrollRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="flex overflow-x-auto scrollbar-hide gap-6 sm:gap-8 snap-x snap-mandatory pb-4"
            >
              {doctors.map((doctor, index) => (
                <ScrollReveal key={index} delay={index * 80}>
                  <Card className="min-w-[280px] sm:min-w-[340px] md:min-w-[380px] lg:min-w-[400px] snap-start bg-gradient-to-br from-white to-rose-50 shadow-xl rounded-3xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 flex-shrink-0 overflow-hidden">
                    <CardContent className="p-0 flex flex-col h-full">
                      {/* Doctor Image */}
                      <div className="relative w-full h-64 sm:h-72 overflow-hidden">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      </div>

                      {/* Doctor Info */}
                      <div className="p-6 sm:p-8 flex flex-col flex-1">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                          {doctor.name}
                        </h3>
                        <p className="text-rose-600 font-semibold mb-4 text-sm sm:text-base">
                          {doctor.title}
                        </p>

                        <div className="space-y-3 text-xs sm:text-sm mb-5">
                          <div className="flex items-start gap-2 sm:gap-3">
                            <Heart className="w-4 sm:w-5 h-4 sm:h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-gray-900">{t.specialty}:</span>
                              <span className="text-gray-600 ml-1">{doctor.specialty}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 sm:gap-3">
                            <Award className="w-4 sm:w-5 h-4 sm:h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-gray-900">{t.experience}:</span>
                              <span className="text-gray-600 ml-1">{doctor.experience}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 sm:gap-3">
                            <GraduationCap className="w-4 sm:w-5 h-4 sm:h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-gray-900">{t.education}:</span>
                              <span className="text-gray-600 ml-1">{doctor.education}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed flex-1">
                          {doctor.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== QUOTE ===== */}
        <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-rose-50 via-white to-rose-100 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              “Behind every new life, there is a team that truly cares.”
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Our doctors combine science, compassion, and dedication to bring hope to families everywhere.
            </p>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  )
}
