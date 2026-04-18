import { motion } from 'framer-motion'

type Props = {
  children: React.ReactNode
  size?: 'md' | 'lg' | 'xl'
  className?: string
  onClick?: () => void
}

const sizeClasses = {
  md: 'min-h-[44px] px-6 py-3 text-[0.9375rem] font-semibold',
  lg: 'min-h-[48px] px-8 py-3.5 text-[0.9375rem] font-semibold',
  xl: 'min-h-[52px] px-10 py-4 text-[0.9375rem] font-semibold sm:text-[1.0625rem]',
}

export function ReserveButton({
  children,
  size = 'lg',
  className = '',
  onClick,
}: Props) {
  const scrollToReserve = () => {
    document.getElementById('reserve-anchor')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  return (
    <motion.button
      type="button"
      onClick={onClick ?? scrollToReserve}
      whileHover={{
        scale: 1.02,
        y: -2,
        boxShadow:
          '0 16px 32px -8px rgba(34, 197, 94, 0.45), 0 0 0 1px rgba(34, 197, 94, 0.2)',
      }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={[
        'relative inline-flex w-auto max-w-none shrink-0 items-center justify-center gap-2 rounded-2xl font-semibold tracking-tight text-[#052e16]',
        'bg-[#22C55E] shadow-md shadow-emerald-500/25',
        'ring-2 ring-[#22C55E]/30 ring-offset-2 ring-offset-[#F8FAFC]',
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      <span className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/30 to-transparent opacity-50" />
      <span className="relative">{children}</span>
    </motion.button>
  )
}
