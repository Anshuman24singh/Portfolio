"use client"

import { motion, type Variants } from "framer-motion"
import { cn } from "../utils/cn"
 // if you don't have this, see note below

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
}

/**
 * Simple 3D-ish scroll reveal using Framer Motion.
 * Fades in, slides up slightly, and eases the perspective.
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y: 24, rotateX: -8 },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
    },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      style={{ transformPerspective: 1000 }}
      className={cn("will-change-transform backface-hidden", className)}
    >
      {children}
    </motion.div>
  )
}

/* If you don't have a cn() helper, create /utils/cn.ts with:
export function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ")
}
*/
