import { motion } from 'framer-motion'

type Props = {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

/**
 * Rounded, framed section artwork — pairs with landing copy.
 */
export function SectionImage({
  src,
  alt,
  className = '',
  priority = false,
}: Props) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={['group relative mx-auto w-full max-w-4xl', className].join(
        ' ',
      )}
    >
      <div className="pointer-events-none absolute -inset-px rounded-[1.125rem] bg-gradient-to-br from-[#22C55E]/20 via-transparent to-[#EA580C]/15 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-lg shadow-slate-200/80 ring-1 ring-slate-100">
        <img
          src={src}
          alt={alt}
          width={1200}
          height={675}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </motion.figure>
  )
}
