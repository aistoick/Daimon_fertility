"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Home, Stethoscope, Info, BookOpen } from "lucide-react"
import { useState } from "react"
import { LanguageSwitcher } from "./language-switcher"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language } = useLanguage()
  const t = translations[language].nav

  const navigation = [
    { name: t.home, href: "/", icon: Home },
    { name: t.doctors, href: "/doctors", icon: Stethoscope },
    { name: t.departments, href: "/departments", icon: Info },
    { name: t.about, href: "/about", icon: Info },
    { name: t.blog, href: "/blog", icon: BookOpen },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3 md:py-4">
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0">
          <Image
            src="/images/logo.png"
            alt="Daimon Fertility"
            width={200}
            height={60}
            className="h-8 sm:h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-8 items-center">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-xs font-medium transition-all hover:text-primary relative group flex items-center gap-1.5 ${
                  pathname === item.href ? "text-primary" : "text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${pathname === item.href ? "w-full" : "w-0 group-hover:w-full"}`}
                ></span>
              </Link>
            )
          })}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher />
          <Link href="/contact">
            <Button
              size="sm"
              className="rounded-full shadow-md hover:shadow-lg transition-all h-10 bg-red-600 hover:bg-red-700"
            >
              <Phone className="w-3.5 h-3.5 mr-2" />
              {t.contact}
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border shadow-lg animate-fade-in">
          <div className="space-y-1 px-4 sm:px-6 py-4">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 py-2.5 px-3 text-sm font-medium rounded-lg transition-colors ${
                    pathname === item.href ? "text-primary bg-primary/5" : "text-foreground hover:bg-accent"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              )
            })}
            <div className="pt-3">
              <Link href="/contact" className="block">
                <Button size="sm" className="w-full rounded-full bg-red-600 hover:bg-red-700 text-sm h-10">
                  <Phone className="w-3.5 h-3.5 mr-2" />
                  {t.contact}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
