import { motion } from 'framer-motion'

export function PageBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[#F8FAFC]"
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e2e8f0 1px, transparent 1px),
            linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />
      <motion.div
        className="absolute -right-[20%] top-[8%] h-[420px] w-[420px] rounded-full bg-indigo-200/50 blur-[100px]"
        animate={{ opacity: [0.4, 0.65, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-[15%] bottom-[10%] h-[380px] w-[380px] rounded-full bg-emerald-200/45 blur-[90px]"
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
