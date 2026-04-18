import { motion } from 'framer-motion'
import { SEATS_FILLED, SEATS_LEFT, SEATS_TOTAL } from '../constants'

export function SeatsLeft() {
  const pct = (SEATS_FILLED / SEATS_TOTAL) * 100

  return (
    <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-md sm:p-5">
      <p className="mb-3 text-center text-sm font-bold tracking-tight text-[#EA580C] sm:text-base">
        Only {SEATS_LEFT} seats left
      </p>
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#475569] sm:text-sm">
        <span>Seats filled</span>
        <span className="font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
          {SEATS_FILLED}/{SEATS_TOTAL}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#EEF2FF] ring-1 ring-[#E2E8F0]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#EF4444]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <p className="mt-2.5 text-center text-xs leading-normal text-[#64748B]">
        Limited capacity — registrations close when full.
      </p>
    </div>
  )
}
