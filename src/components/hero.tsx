'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, hsl(250 90% 65%) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(250 90% 65% / 0.08) 0%, transparent 65%)',
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative z-10 max-w-3xl text-center"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeUp} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-wide uppercase rounded-full bg-white/5 border border-white/10 text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Version 1.0
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6"
        >
          Build something{' '}
          <span className="gradient-text">amazing</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          A modern starter template with smooth animations, dark theme and
          everything you need to launch fast.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          <motion.a
            href="#cta"
            className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 text-sm font-bold bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors"
            whileHover={{ scale: 1.03, boxShadow: '0 0 30px hsl(250 90% 65% / 0.3)' }}
            whileTap={{ scale: 0.97 }}
          >
            Get Started
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#features"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 text-sm font-semibold text-zinc-300 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:text-white transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs text-zinc-500 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-zinc-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
