import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    q: 'Will I get a recording?',
    a: 'No. Live-only. If you need replay comfort, skip this.',
  },
  {
    q: 'I’m strong technically, but I’ve never sold anything. Is this for me?',
    a: 'Yes—if you’re willing to talk to people and ask for money. This is built for 8–12 year engineers who feel the job-risk pressure.',
  },
  {
    q: 'Will you get me customers?',
    a: 'No. You get the system and the plan. You run the outreach.',
  },
  {
    q: 'What if I can’t attend live?',
    a: 'Don’t buy. This is for people who show up.',
  },
  {
    q: 'Why only ₹199?',
    a: 'Low friction, high seriousness. It filters tourists without robbing you.',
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
