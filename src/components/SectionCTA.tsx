import { motion } from 'framer-motion'
import { ReserveButton } from './ReserveButton'

type Props = {
  size?: 'lg' | 'xl'
  className?: string
}

export function SectionCTA({ size = 'lg', className = '' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'mt-12 flex flex-col items-center gap-2 border-t border-[#E2E8F0] pt-12 text-center sm:mt-16 sm:pt-16',
        className,
      ].join(' ')}
    >
      <ReserveButton
        size={size}
        className="w-full max-w-md sm:w-auto sm:max-w-none"
      >
        {'\uD83D\uDC49'} Reserve Your Seat for {'\u20B9'}199
      </ReserveButton>
      <p className="text-sm font-medium leading-normal text-[#475569]">
        Instant access after payment
      </p>
      <p className="text-sm font-semibold leading-snug text-[#EA580C]">
        Only 50 seats. No recording. Live only.
      </p>
    </motion.div>
  )
}
