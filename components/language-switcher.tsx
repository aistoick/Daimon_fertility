"use client"

import { useLanguage } from "@/lib/language-context"
import type { Language } from "@/lib/translations"
import { useState } from "react"

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "eng" },
  { code: "uz", label: "uzb" },
  { code: "ru", label: "rus" },
  { code: "ja", label: "jap" },
]

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium"
        aria-label="Change language"
      >
        {languages.find((l) => l.code === language)?.label.toUpperCase()}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors text-sm font-medium ${
                language === lang.code ? "bg-red-50 text-red-600" : ""
              }`}
            >
              {lang.label.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
