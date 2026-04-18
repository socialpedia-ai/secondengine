import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { WEBINAR_START_ISO } from '../constants'

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

export function CountdownTimer() {
  const target = new Date(WEBINAR_START_ISO).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const diff = Math.max(0, target - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const mins = Math.floor((diff / (1000 * 60)) % 60)
  const secs = Math.floor((diff / 1000) % 60)

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Mins', value: mins },
    { label: 'Secs', value: secs },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {units.map((u) => (
        <motion.div
          key={u.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-w-[4.25rem] flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-3 py-3 shadow-sm sm:min-w-[4.75rem] sm:px-3.5 sm:py-3.5"
        >
          <span className="font-mono text-xl font-bold tabular-nums tracking-tight text-[#0F172A] sm:text-2xl">
            {u.label === 'Days' ? u.value : pad(u.value)}
          </span>
          <span className="mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-[#64748B]">
            {u.label}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
