"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ChevronDown, Stethoscope, Activity, Syringe, TestTube2, HeartPulse } from "lucide-react"

const departments = [
  {
    title: "Gynecology",
    icon: Stethoscope,
    description:
      "Comprehensive women's health care and reproductive consultations.",
    services: [
      "Gynecological Examination",
      "Initial Consultation for Couples",
    ],
  },
  {
    title: "Ultrasound (USG)",
    icon: Activity,
    description:
      "High-quality ultrasound diagnostics for accurate reproductive and internal health evaluations.",
    services: [
      "Initial Ultrasound Examination",
      "Folliculometry",
      "Transvaginal Ultrasound",
      "Pregnancy Ultrasound",
      "Kidney and Abdominal Organ Scan",
      "Male Prostate Ultrasound",
      "Breast Ultrasound",
    ],
  },
  {
    title: "Procedures & Treatments",
    icon: Syringe,
    description:
      "Therapeutic and supportive procedures for reproductive health and overall wellness.",
    services: ["Zinda Apparatus Therapy", "Medical Treatment Procedures", "Injections"],
  },
  {
    title: "Laboratory Tests",
    icon: TestTube2,
    description:
      "Comprehensive diagnostic testing to assess hormonal, metabolic, and infectious health parameters.",
    services: [
      "FSH (Follicle-Stimulating Hormone)",
      "LH (Luteinizing Hormone)",
      "AMH (Anti-Müllerian Hormone)",
      "Testosterone",
      "Prolactin",
      "TSH (Thyroid-Stimulating Hormone)",
      "Insulin",
      "TORCH Panel",
      "Hepatitis B & C",
      "HIV Test",
      "CBC (Complete Blood Count)",
      "Urine Analysis (OAM)",
      "Blood Group Typing",
      "Coagulogram",
      "Clotting/Coagulation Test",
      "HCG (Pregnancy Test)",
      "Smear Test",
      "Spermogram",
    ],
  },
  {
    title: "Comprehensive Care",
    icon: HeartPulse,
    description:
      "A holistic approach combining advanced fertility treatments, wellness, and continuous support for your journey.",
    services: [
      "Personalized Treatment Planning",
      "Fertility & Wellness Counseling",
      "Follow-up and Emotional Support",
    ],
  },
]

export default function DepartmentsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <SakuraPetals />
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-rose-50 to-white text-center">
          <ScrollReveal>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our Medical Departments
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our specialized medical and diagnostic departments, combining expertise with compassionate care.
            </p>
          </ScrollReveal>
        </section>

        {/* Accordion Section */}
        <section className="py-20 px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto space-y-6">
            {departments.map((dept, index) => {
              const Icon = dept.icon
              const isOpen = openIndex === index

              return (
                <ScrollReveal key={index}>
                  <div
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-rose-300 bg-rose-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-rose-100"
                    }`}
                  >
                    {/* Title Bar */}
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex justify-between items-center px-6 py-5 text-left transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-full transition-colors ${
                            isOpen ? "bg-rose-100 text-rose-600" : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h2
                          className={`font-serif text-xl md:text-2xl font-semibold ${
                            isOpen ? "text-rose-700" : "text-gray-800"
                          }`}
                        >
                          {dept.title}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${
                          isOpen ? "rotate-180 text-rose-600" : "text-gray-500"
                        }`}
                      />
                    </button>

                    {/* Expandable Content */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen ? "max-h-[600px] px-6 pb-6" : "max-h-0"
                      }`}
                    >
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                        {dept.description}
                      </p>
                      <ul className="space-y-1">
                        {dept.services.map((service, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start">
                            <span className="text-rose-600 mr-2">•</span>
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 lg:px-8 bg-rose-50 text-center">
          <ScrollReveal className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl font-bold mb-6 text-gray-900">
              Need Help Choosing the Right Department?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Book a consultation with our specialists to discuss your unique needs and get a personalized plan.
            </p>
            <button className="px-8 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-medium shadow-md transition">
              Schedule Consultation
            </button>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
