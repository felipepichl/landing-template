'use client'

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef } from 'react'

import MotionWrapper from './motion-wrapper'

function AnimatedNumber({
  value,
  suffix = '',
}: {
  value: number
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { stiffness: 50, damping: 20 })
  const display = useTransform(spring, (v) => {
    if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
    return Math.floor(v).toString()
  })

  useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, value, motionValue])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  )
}

const stats = [
  { value: 10000, suffix: '+', label: 'Users' },
  { value: 99, suffix: '.9%', label: 'Uptime' },
  { value: 150, suffix: '+', label: 'Countries' },
  { value: 4, suffix: '.9', label: 'Rating' },
]

export default function Stats() {
  return (
    <section id="stats" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <MotionWrapper>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 md:gap-0 md:divide-x md:divide-zinc-800">
            {stats.map((s) => (
              <div key={s.label} className="text-center px-4 md:px-6">
                <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-2">
                  <AnimatedNumber value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-zinc-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
