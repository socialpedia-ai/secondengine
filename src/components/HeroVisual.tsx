import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-md lg:max-w-none"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-emerald-50" />
      <div className="absolute inset-3 flex flex-col rounded-xl border border-[#E2E8F0] bg-white/90 p-4 shadow-sm sm:inset-4 sm:p-5">
        <div className="mb-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
        </div>
        <div className="space-y-2.5 font-mono text-xs leading-relaxed tracking-tight text-[#475569] sm:text-[0.8125rem] sm:leading-relaxed">
          <p>
            <span className="text-[#22C55E]">→</span> validate idea · first
            customer
          </p>
          <p className="font-sans text-sm font-semibold leading-snug tracking-normal text-[#0F172A] sm:text-base">
            60-day execution blueprint
          </p>
          <p className="opacity-75">Live workshop • limited seats</p>
        </div>

        <div className="mt-auto rounded-xl border border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFC] to-white p-3 shadow-inner sm:p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
            Next live session
          </p>
          <div className="flex flex-wrap items-stretch gap-2 sm:gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 shadow-sm sm:px-3.5 sm:py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]">
                <Calendar className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#64748B]">Date</p>
                <p className="truncate text-base font-bold tabular-nums tracking-tight text-[#0F172A]">
                  May 3rd
                </p>
              </div>
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 shadow-sm sm:px-3.5 sm:py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]">
                <Clock className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#64748B]">Time</p>
                <p className="truncate text-base font-bold tabular-nums tracking-tight text-[#0F172A]">
                  10 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
