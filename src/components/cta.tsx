'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import MotionWrapper from './motion-wrapper'

export default function CTA() {
  return (
    <section id="cta" className="py-28 px-6">
      <div className="max-w-6xl mx-auto relative">
        {/* Background glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, hsl(250 90% 65% / 0.1) 0%, transparent 65%)',
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <MotionWrapper className="relative">
          <div className="text-center p-8 sm:p-12 md:p-16 rounded-3xl bg-zinc-900/60 border border-zinc-800/60 backdrop-blur-sm">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight mb-4">
              Ready to <span className="gradient-text">get started</span>?
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-md mx-auto mb-8">
              Start building your next project today with a modern foundation.
            </p>
            <motion.a
              href="#"
              className="group inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors"
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px hsl(250 90% 65% / 0.3)' }}
              whileTap={{ scale: 0.97 }}
            >
              Get Started Now
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
