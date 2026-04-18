import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className = '', hover = true }: Props) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow:
                '0 12px 24px -6px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(226, 232, 240, 0.9)',
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className={[
        'flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-md',
        className,
      ].join(' ')}
    >
      {children}
    </motion.div>
  )
}
