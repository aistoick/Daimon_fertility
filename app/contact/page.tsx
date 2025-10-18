"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react"
import { SakuraPetals } from "@/components/sakura-petals"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { useState } from "react"

export default function ContactPage() {
  const { language } = useLanguage()
  const t = translations[language].contact
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We will contact you soon.")
    setFormData({ name: "", email: "", phone: "", date: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <SakuraPetals />
      <Header />
      <main className="pt-24">
        <section className="py-20 px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal className="text-center mb-16">
              <span className="text-sm font-medium tracking-wider uppercase text-red-600 mb-4 block">{t.title}</span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance text-gray-900">
                {t.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto text-pretty leading-relaxed">
                {t.subtitle}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {[
                {
                  icon: Phone,
                  title: t.phone,
                  content: t.phoneNum,
                  subtext: t.phoneHours,
                },
                {
                  icon: Mail,
                  title: t.email,
                  content: t.emailAddr,
                  subtext: t.emailReply,
                },
                {
                  icon: MapPin,
                  title: t.location,
                  content: t.locationAddr,
                  subtext: t.locationCity,
                },
                {
                  icon: Clock,
                  title: t.hours,
                  content: t.hoursTime,
                  subtext: t.hoursClosed,
                },
              ].map((contact, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="border-gray-200 hover:border-red-300 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group bg-white h-full">
                    <CardContent className="pt-8 pb-6 px-6">
                      <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <contact.icon className="w-6 h-6 text-red-600" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2 font-serif text-gray-900">{contact.title}</h3>
                      <p className="text-sm font-medium text-gray-900 mb-1">{contact.content}</p>
                      <p className="text-xs text-gray-600">{contact.subtext}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="bg-red-50 rounded-3xl p-12">
                <div className="max-w-2xl mx-auto">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                    {t.consultationTitle}
                  </h2>
                  <p className="text-lg text-gray-700 mb-8">{t.consultationDesc}</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Preferred Date</label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all resize-none"
                        placeholder="Tell us about your fertility journey..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full text-base px-8 h-14 group shadow-lg bg-red-600 hover:bg-red-700 text-white"
                    >
                      {t.bookConsultation}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </form>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
