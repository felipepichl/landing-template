'use client'

import { motion, useInView } from 'framer-motion'
import { BarChart3, Gauge, Layers, Lock, Shield, Zap } from 'lucide-react'
import { useRef } from 'react'

import MotionWrapper from './motion-wrapper'

const features = [
  {
    Icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for performance with instant page loads and smooth transitions.',
  },
  {
    Icon: Shield,
    title: 'Secure by Default',
    description: 'Built-in security best practices to keep your application safe.',
  },
  {
    Icon: Gauge,
    title: 'High Performance',
    description: 'Benchmarked and tuned for the best possible user experience.',
  },
  {
    Icon: Layers,
    title: 'Modular Design',
    description: 'Composable components that work together seamlessly.',
  },
  {
    Icon: Lock,
    title: 'Type Safe',
    description: 'Full TypeScript support with strict type checking throughout.',
  },
  {
    Icon: BarChart3,
    title: 'Analytics Ready',
    description: 'Easy integration with any analytics platform out of the box.',
  },
]

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <MotionWrapper className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-xs tracking-widest uppercase rounded-full bg-white/5 border border-white/10 text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
            Everything you need
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            A complete set of tools and components to build modern web applications.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/60 hover:border-zinc-700 transition-colors duration-300"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                <f.Icon size={18} className="text-accent" />
              </div>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.description}</p>

              <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(ellipse at 50% 0%, hsl(250 90% 65% / 0.05) 0%, transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
