'use client'

import { motion, type Variants } from 'framer-motion'
import { type ReactNode } from 'react'

const directions = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
}

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  direction?: keyof typeof directions
}

export default function MotionWrapper({
  children,
  className,
  delay = 0,
  direction = 'up',
}: Props) {
  const variants: Variants = {
    hidden: { opacity: 0, ...directions[direction] },
    visible: { opacity: 1, x: 0, y: 0 },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
