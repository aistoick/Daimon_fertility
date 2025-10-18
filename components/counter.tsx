"use client"

import { useEffect, useRef, useState } from "react"

interface CounterProps {
  end: number
  label: string
  suffix?: string
}

export function Counter({ end, label, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0)
  const counterRef = useRef<HTMLDivElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          const duration = 2000 // 2 seconds
          const steps = 60
          const increment = end / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.5 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [end])

  return (
    <div ref={counterRef} className="text-center group">
      <div className="font-serif text-6xl md:text-7xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform duration-300 tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="text-base font-semibold text-foreground">{label}</div>
    </div>
  )
}
