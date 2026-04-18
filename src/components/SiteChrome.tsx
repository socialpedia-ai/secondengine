import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ReserveButton } from './ReserveButton'

export function SiteChrome() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const scrollable = el.scrollHeight - el.clientHeight
      const p = scrollable <= 0 ? 0 : (el.scrollTop / scrollable) * 100
      setProgress(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-[100]">
      <div className="pointer-events-none h-1 bg-[#E2E8F0]" aria-hidden>
        <motion.div
          className="h-full rounded-r-full bg-[#22C55E]"
          style={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
        />
      </div>
      <header className="border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-6 py-3.5">
          <span className="text-[0.9375rem] font-semibold tracking-tight text-[#0F172A] sm:text-base">
            Live Workshop
          </span>
          <ReserveButton size="md" className="max-w-[min(100vw-8rem,14rem)] text-[0.75rem] sm:max-w-none sm:text-[0.9375rem]">
            Get My Seat Before It’s Full ({'\u20B9'}199)
          </ReserveButton>
        </div>
      </header>
    </div>
  )
}
