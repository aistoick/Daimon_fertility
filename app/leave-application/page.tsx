"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Users, Calendar, FileText, ArrowRight } from "lucide-react"
import { useState } from "react"
import { SakuraPetals } from "@/components/sakura-petals"

export default function LeaveApplicationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <>
      <SakuraPetals />
      <Header />
      <main className="pt-24">
        <section className="py-20 px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-16">
              <span className="text-sm font-medium tracking-wider uppercase text-red-600 mb-4 block">
                Start Your Journey
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance text-gray-900">
                Leave an Application
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto text-pretty leading-relaxed">
                Connect with our fertility specialists and take the first step toward your dream of parenthood.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  icon: Users,
                  title: "Expert Doctors",
                  description: "Board-certified reproductive endocrinologists with decades of experience",
                },
                {
                  icon: Calendar,
                  title: "Flexible Scheduling",
                  description: "Convenient appointment times tailored to your needs",
                },
                {
                  icon: FileText,
                  title: "Personalized Plans",
                  description: "Customized treatment protocols for your unique situation",
                },
              ].map((feature, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="border-gray-200 hover:border-red-300 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group bg-white h-full">
                    <CardContent className="pt-8 pb-6 px-6">
                      <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="w-6 h-6 text-red-600" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2 font-serif text-gray-900">{feature.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <Card className="border-gray-200 bg-white shadow-lg">
                <CardContent className="pt-8 pb-8 px-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Full Name *</label>
                        <Input
                          type="text"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="rounded-lg border-gray-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Email *</label>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="rounded-lg border-gray-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Phone *</label>
                        <Input
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="rounded-lg border-gray-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">Age</label>
                        <Input
                          type="number"
                          placeholder="Your age"
                          value={formData.age}
                          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                          className="rounded-lg border-gray-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">Message</label>
                      <Textarea
                        placeholder="Tell us about your fertility journey and what you're looking for..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="rounded-lg border-gray-300 min-h-32"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full h-12 group bg-red-600 hover:bg-red-700 text-white"
                    >
                      Submit Application
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
