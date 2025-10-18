"use client"

import { Button } from "@/components/ui/button"
import { Calendar, HeartHandshake } from "lucide-react"
import { useEffect, useRef } from "react"
import { Counter } from "./counter"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export function AnimatedHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { language } = useLanguage()
  const t = translations[language].hero

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section className="relative flex items-center justify-center h-screen overflow-hidden bg-black">
      {/* Fullscreen background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Subtle gradient for clarity */}
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/25 to-black/40" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-end px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl text-right animate-float-up text-white">
          {/* Tagline */}
          <div className="inline-flex items-center justify-end mb-5 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <HeartHandshake className="h-4 w-4 mr-2 text-red-400" />
            Compassionate Fertility Care in Japan
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.15] mb-6 drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)]">
            <span className="block">{t.title.split("Parenthood")[0]}</span>
            <span className="text-red-500 drop-shadow-[0_2px_10px_rgba(255,0,0,0.4)]">
              Parenthood
            </span>
            <span className="block">{t.title.split("Parenthood")[1]}</span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-gray-100/90 leading-relaxed mb-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Discover gentle fertility treatments where advanced reproductive medicine
            meets the timeless healing traditions of Japan — guiding hopeful parents
            toward new beginnings.
          </p>

          {/* Button + Counter inline */}
          <div className="flex flex-wrap items-center justify-end gap-6">
            <Button
              size="lg"
              className="rounded-full px-8 h-12 bg-red-600 hover:bg-red-700 text-white text-base font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-[2px]"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>

            <div className="flex items-baseline gap-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              <Counter
                end={5000}
                suffix="+"
                className="text-4xl sm:text-5xl font-bold text-white"
              />
              <span className="text-lg font-medium text-gray-100">
                Families Helped
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Soft bottom fade for polish */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
    </section>
  )
}
