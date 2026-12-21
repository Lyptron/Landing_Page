'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedNumberProps {
  value: string
  duration?: number
  className?: string
  delay?: number
}

interface ParsedNumber {
  prefix: string
  targetNumber: number | null
  suffix: string
  decimals: number
  isRange: boolean
  rangeStart?: number
  rangeEnd?: number
}

function parseStatValue(raw: string): ParsedNumber {
  const str = raw.trim()

  // Handle ranges like "4–8" or "4-8"
  const rangeMatch = str.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)(.*)$/)
  if (rangeMatch) {
    return {
      prefix: '',
      targetNumber: null,
      isRange: true,
      rangeStart: parseFloat(rangeMatch[1]),
      rangeEnd: parseFloat(rangeMatch[2]),
      suffix: rangeMatch[3] || '',
      decimals: 0,
    }
  }

  // Handle formats like "<24h", "₹0 → ₹10L", "50+", "98%", "99.9%", "100", "100/100", "4+", "10k+", "8.4ms", "#1"
  if (str.includes('→')) {
    // Special transition like "₹0 → ₹10L"
    return {
      prefix: '',
      targetNumber: null,
      suffix: str,
      decimals: 0,
      isRange: false,
    }
  }

  if (str.includes('/')) {
    // Format like "100/100" or "40/wk"
    const slashMatch = str.match(/^(\d+)\/(\d+)$/)
    if (slashMatch) {
      return {
        prefix: '',
        targetNumber: parseInt(slashMatch[1], 10),
        suffix: `/${slashMatch[2]}`,
        decimals: 0,
        isRange: false,
      }
    }
    const unitMatch = str.match(/^(\d+)\/([a-zA-Z]+)$/)
    if (unitMatch) {
      return {
        prefix: '',
        targetNumber: parseInt(unitMatch[1], 10),
        suffix: `/${unitMatch[2]}`,
        decimals: 0,
        isRange: false,
      }
    }
  }

  const match = str.match(/^([^0-9.]*)(\d+(?:\.\d+)?)(.*)$/)
  if (!match) {
    return {
      prefix: '',
      targetNumber: null,
      suffix: str,
      decimals: 0,
      isRange: false,
    }
  }

  const prefix = match[1] || ''
  const numStr = match[2]
  const suffix = match[3] || ''
  const targetNumber = parseFloat(numStr)
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0

  return {
    prefix,
    targetNumber,
    suffix,
    decimals,
    isRange: false,
  }
}

/**
 * AnimatedNumber component that counts up smoothly with easeOutExpo
 * when entering the viewport.
 */
export default function AnimatedNumber({
  value,
  duration = 1.8,
  className = '',
  delay = 0,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [displayValue, setDisplayValue] = useState<string>('0')

  useEffect(() => {
    if (!inView) return

    const parsed = parseStatValue(value)

    if (parsed.isRange && parsed.rangeStart !== undefined && parsed.rangeEnd !== undefined) {
      let start: number | null = null
      let rafId: number

      const timeoutId = setTimeout(() => {
        const step = (timestamp: number) => {
          if (!start) start = timestamp
          const elapsed = (timestamp - start) / 1000
          const progress = Math.min(elapsed / duration, 1)

          // easeOutExpo
          const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)

          const currentStart = Math.round(parsed.rangeStart! * ease)
          const currentEnd = Math.round(parsed.rangeEnd! * ease)

          setDisplayValue(`${currentStart}–${currentEnd}${parsed.suffix}`)

          if (progress < 1) {
            rafId = requestAnimationFrame(step)
          } else {
            setDisplayValue(value)
          }
        }
        rafId = requestAnimationFrame(step)
      }, delay * 1000)

      return () => {
        clearTimeout(timeoutId)
        cancelAnimationFrame(rafId)
      }
    }

    if (parsed.targetNumber === null) return // shown as-is by the render below

    const { prefix, targetNumber, suffix, decimals } = parsed
    let startTimestamp: number | null = null
    let rafId: number

    const timeoutId = setTimeout(() => {
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp
        const elapsed = (timestamp - startTimestamp) / 1000
        const progress = Math.min(elapsed / duration, 1)

        // Exponential ease out
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        const current = targetNumber * ease

        const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
        setDisplayValue(`${prefix}${formatted}${suffix}`)

        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          setDisplayValue(value)
        }
      }
      rafId = requestAnimationFrame(step)
    }, delay * 1000)

    return () => {
      clearTimeout(timeoutId)
      cancelAnimationFrame(rafId)
    }
  }, [inView, value, duration, delay])

  const { prefix, suffix, targetNumber, isRange } = parseStatValue(value)
  const isStatic = !isRange && targetNumber === null

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {inView ? (isStatic ? value : displayValue) : prefix + '0' + suffix}
    </span>
  )
}
