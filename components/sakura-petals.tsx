"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
}

export function SakuraPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const petalArray: Petal[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 18 + Math.random() * 12,
      size: 0.7 + Math.random() * 0.6,
    }))
    setPetals(petalArray)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-fall-petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            transform: `scale(${petal.size})`,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <defs>
              <radialGradient id={`petal-gradient-${petal.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFD4E0" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#FFB7C5" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FFA0B4" stopOpacity="0.6" />
              </radialGradient>
            </defs>
            <path
              d="M8 1C8 1 6 3.5 6 5.5C6 7.5 8 8 8 8C8 8 8 6 10 6C12 6 14 8 14 8C14 8 12 8 12 10C12 12 14 14 14 14C14 14 12 12 10 12C8 12 8 15 8 15C8 15 8 12 6 12C4 12 2 14 2 14C2 14 4 12 4 10C4 8 2 8 2 8C2 8 4 6 6 6C8 6 8 1 8 1Z"
              fill={`url(#petal-gradient-${petal.id})`}
            />
          </svg>
        </div>
      ))}
    </div>
  )
}
