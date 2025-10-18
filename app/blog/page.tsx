"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    title: "Fertility Basics: Understanding Your Reproductive Health",
    excerpt:
      "Learn about key biological factors that influence fertility and how early diagnosis helps improve treatment outcomes.",
    date: "March 15, 2024",
    category: "Fertility",
    readTime: "8 min read",
  },
  {
    title: "Modern IVF Treatments and What to Expect",
    excerpt:
      "An overview of the IVF process, common techniques, and what patients can expect during each stage of treatment.",
    date: "March 10, 2024",
    category: "Treatments",
    readTime: "9 min read",
  },
  {
    title: "Comprehensive Diagnostic Tests for Fertility",
    excerpt:
      "Explore essential hormonal and imaging tests used to diagnose fertility conditions accurately and efficiently.",
    date: "March 5, 2024",
    category: "Diagnostics",
    readTime: "6 min read",
  },
  {
    title: "Preparing for Your IVF Journey",
    excerpt:
      "Practical medical and emotional preparation steps to help you achieve a smoother, more confident IVF experience.",
    date: "February 28, 2024",
    category: "Treatments",
    readTime: "7 min read",
  },
  {
    title: "Wellness Support During Fertility Treatment",
    excerpt:
      "A guide to maintaining physical and emotional balance with nutrition, rest, and lifestyle adjustments during treatment.",
    date: "February 20, 2024",
    category: "Wellness Support",
    readTime: "5 min read",
  },
  {
    title: "Hormonal Imbalance and Female Fertility",
    excerpt:
      "Understanding the role of key hormones such as FSH, LH, and AMH in the reproductive system and their impact on fertility.",
    date: "February 15, 2024",
    category: "Diagnostics",
    readTime: "8 min read",
  },
]

// Clinic-relevant categories
const categories = ["All", "Fertility", "Treatments", "Diagnostics", "Wellness Support"]

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory)

  return (
    <>
      <SakuraPetals />
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-rose-50 to-white text-center">
          <ScrollReveal>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Fertility Clinic Articles & Insights
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Expert resources and medical guidance from our fertility specialists — learn, prepare, and move forward with confidence.
            </p>
          </ScrollReveal>
        </section>

        {/* Category Filter */}
        <section className="bg-white border-t border-b border-gray-100 py-6 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-rose-600 text-white shadow-md"
                    : "bg-rose-50 text-rose-600 hover:bg-rose-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            {filteredPosts.length === 0 ? (
              <p className="text-center text-gray-500 text-lg py-20">
                No articles available for this category yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <ScrollReveal key={index} delay={index * 80}>
                    <div className="group flex flex-col justify-between rounded-2xl border border-gray-200 hover:border-rose-200 bg-white hover:bg-rose-50/40 transition-all duration-300 shadow-sm hover:shadow-md p-6 h-full">
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-500">• {post.readTime}</span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-5">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-rose-600 hover:text-rose-700 group-hover:translate-x-1 transition-transform"
                        >
                          Read More
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
