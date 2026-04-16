import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    q: 'Do I need startup experience?',
    a: 'No. You need willingness to execute.',
  },
  {
    q: 'Will I get recording?',
    a: 'No. This is live-only to ensure serious participation.',
  },
  {
    q: 'Is this for beginners?',
    a: 'No. This is for engineers with experience who want real execution.',
  },
  {
    q: 'Will I get customers after this?',
    a: "You'll get a clear system to get them. Execution is on you.",
  },
]

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((item, i) => {
        const isOpen = open === i
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-md"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[0.9375rem] font-semibold leading-snug text-[#0F172A] transition hover:bg-[#F8FAFC] sm:text-base"
            >
              <span className="pr-2">{item.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                className="inline-flex shrink-0 text-[#22C55E]"
                aria-hidden
              >
                <ChevronDown className="h-5 w-5" strokeWidth={2.25} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="border-t border-[#E2E8F0] px-5 pb-4 pt-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
