'use client'

import { motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

type CounterProps = {
  value: number
  prefix?: string
  suffix?: string
}

export default function Counter({
  value,
  prefix = '',
  suffix = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  })

  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 1600
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime

      const progress = Math.min(
        elapsed / duration,
        1
      )

      // Smooth ease-out
      const eased =
        1 - Math.pow(1 - progress, 3)

      setCount(
        Math.floor(value * eased)
      )

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value])

  return (
    <motion.span
      ref={ref}
      initial={{
        opacity: 0,
        scale: 0.7,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </motion.span>
  )
}