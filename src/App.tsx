import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, Users, Video } from 'lucide-react'
import { FAQAccordion } from './components/FAQAccordion'
import { WhatsAppProofMock } from './components/WhatsAppProofMock'
import { GlassCard } from './components/GlassCard'
import { PageBackground } from './components/PageBackground'
import { Reveal } from './components/Reveal'
import { ReserveButton } from './components/ReserveButton'
import { SectionCTA } from './components/SectionCTA'
import { SiteChrome } from './components/SiteChrome'
import { StickyMobileCTA } from './components/StickyMobileCTA'
import { SEATS_LEFT, SEATS_TOTAL } from './constants'

function SectionShell({
  id,
  children,
  tone = 'base',
  showDividerBefore = false,
  className = '',
}: {
  id?: string
  children: ReactNode
  tone?: 'base' | 'alt'
  showDividerBefore?: boolean
  className?: string
}) {
  const bg = tone === 'alt' ? 'bg-[#EEF2FF]' : 'bg-[#F8FAFC]'
  return (
    <>
      {showDividerBefore ? (
        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent"
          aria-hidden
        />
      ) : null}
      <section
        id={id}
        className={`relative z-10 ${bg} px-6 py-16 sm:py-20 ${className}`}
      >
        <div className="mx-auto max-w-[1100px]">{children}</div>
      </section>
    </>
  )
}

/** Section titles — one scale site-wide */
const h2 =
  'text-center text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl lg:text-[2rem] lg:leading-[1.22]'

export default function App() {
  return (
    <div className="relative min-h-svh pb-28 text-[#475569] md:pb-0">
      <PageBackground />
      <SiteChrome />
      <StickyMobileCTA />

      {/* Hero */}
      <SectionShell
        tone="base"
        className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Reveal>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-[0.8125rem] font-semibold leading-normal text-[#475569] shadow-sm sm:text-sm"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                Live workshop •{' '}
                <strong className="font-bold text-[#0F172A]">{SEATS_TOTAL} seats</strong> •{' '}
                <strong className="font-bold text-[#0F172A]">No recording</strong>
              </motion.span>

              <motion.h1
                className="text-balance text-center text-[clamp(1.875rem,4.2vw+0.5rem,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A] sm:leading-[1.06] lg:text-left"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="block text-[#DC2626]">
                  ₹20–40 LPA engineers are not safe anymore.
                </span>
                <span className="mt-1 block">
                  Your salary is not a safety plan.{' '}
                  <span className="text-[#DC2626]">It’s a leash.</span>
                </span>
              </motion.h1>

              <div className="mx-auto mt-6 max-w-xl space-y-2 text-pretty text-lg leading-[1.55] text-[#475569] sm:text-xl lg:mx-0 lg:text-left">
                <p>
                  For <strong className="font-bold text-[#0F172A]">8–12 year</strong> software
                  engineers.
                </p>
                <p>
                  In the next <strong className="font-bold text-[#0F172A]">60 days</strong>:{' '}
                  <strong className="font-bold text-[#0F172A]">know what to build</strong>,{' '}
                  <strong className="font-bold text-[#0F172A]">get a paying customer</strong>, run
                  a <strong className="font-bold text-[#0F172A]">60-day plan</strong>.
                </p>
                <p>While you keep your job.</p>
              </div>

              <div className="mx-auto mt-4 max-w-xl space-y-2 border-l-4 border-[#EA580C] pl-4 text-left text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base lg:mx-0">
                <p className="font-bold text-[#0F172A]">Built for 10+ year engineers</p>
                <p>Generic startup content will bore you.</p>
                <p>
                  This speaks your language — systems thinking, risk models, validation.
                </p>
                <p>
                  <strong className="text-[#0F172A]">No MBA jargon.</strong>{' '}
                  <strong className="text-[#0F172A]">No hustle theatre.</strong>
                </p>
                <p>Practical path: employee → founder.</p>
              </div>

              <p className="mx-auto mt-5 max-w-lg text-base font-bold leading-snug text-[#EA580C] sm:text-lg lg:mx-0">
                <strong className="font-extrabold">Only {SEATS_TOTAL} seats.</strong> Once
                full, registration closes.{' '}
                <span className="font-semibold text-[#0F172A]">
                  {SEATS_LEFT} left right now.
                </span>
              </p>

              <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-center gap-2 lg:mx-0 lg:items-start">
                <p className="text-center text-xs font-medium text-[#64748B] lg:text-left">
                  100+ paying users already using my system
                </p>
                <ReserveButton
                  size="xl"
                  className="w-full max-w-md lg:w-auto lg:max-w-none"
                >
                  Get My Seat Before It’s Full ({'\u20B9'}199)
                </ReserveButton>
                <p className="text-sm font-medium leading-normal text-[#475569]">
                  Takes 30 seconds. Instant access after payment.
                </p>
                <p className="max-w-md text-sm font-semibold leading-snug text-[#EA580C] lg:text-left">
                  <strong className="font-bold">Live only.</strong> No recording. Not in the
                  room = you miss the system.
                </p>
              </div>
            </Reveal>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:mx-0 lg:max-w-none lg:justify-self-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl shadow-slate-200/80 ring-1 ring-slate-100">
              <img
                src="/hero-host.png"
                alt="Abdul Riyaz — live workshop host"
                width={760}
                height={950}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-[center_15%] sm:aspect-[3/4]"
              />
            </div>
          </motion.div>
        </div>
      </SectionShell>

      {/* Pain */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>
            One income. <span className="text-[#DC2626]">Zero margin for error.</span>
          </h2>
        </Reveal>
        <motion.div
          className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#EDE4D4] bg-[#FFFDF5] p-8 shadow-xl sm:p-10"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-4 text-left text-[0.9375rem] leading-[1.65] sm:text-lg sm:leading-[1.6]">
            <p className="text-[#475569]">
              You’re not nervous because you’re bad at engineering. You’re nervous
              because{' '}
              <strong className="font-bold text-[#0F172A]">
                EMIs, rent, fees, and family
              </strong>{' '}
              don’t care about your performance review.
            </p>
            <p className="text-[#475569]">
              If you’re on{' '}
              <strong className="font-bold text-[#0F172A]">single income</strong>, you
              already know the truth:{' '}
              <strong className="font-bold text-[#0F172A]">
                one decision by someone else
              </strong>{' '}
              can flip your month.
            </p>
            <p className="font-bold leading-snug text-[#DC2626] sm:text-xl">
              Senior people get cut too. Your “experience” is not a guarantee.
            </p>
            <p className="font-bold leading-snug text-[#0F172A] sm:text-lg">
              You’re not safe. You’re just not hit yet.
            </p>
          </div>
        </motion.div>

        <Reveal>
          <GlassCard className="mx-auto mt-10 max-w-3xl border-[#E2E8F0] bg-white p-8 text-left sm:p-10">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#EA580C]">
              The mistake 90% of senior engineers make
            </p>
            <p className="mt-3 text-[0.9375rem] font-bold leading-snug text-[#0F172A] sm:text-lg">
              You have the skills, the salary, the experience — and still you ship on{' '}
              <em className="not-italic text-[#DC2626]">someone else’s</em> product roadmap.
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              This workshop exposes the <strong className="text-[#0F172A]">exact mental trap</strong>{' '}
              that keeps high performers stuck as employees for decades — and the{' '}
              <strong className="text-[#0F172A]">one shift</strong> that breaks it.
            </p>
          </GlassCard>
        </Reveal>

        <SectionCTA />
      </SectionShell>

      {/* Shift */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>
            Coding alone won’t pay your bills{' '}
            <span className="text-[#DC2626]">if the salary stops.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="mx-auto mt-10 max-w-3xl space-y-4 text-center text-[0.9375rem] leading-relaxed text-[#475569] sm:text-lg">
            <p>
              Companies buy your hours at <strong className="text-[#0F172A]">their</strong>{' '}
              price. That’s fine—until it isn’t.
            </p>
            <p>
              You don’t need another certificate. You need{' '}
              <strong className="font-bold text-[#0F172A]">a second path</strong> you can
              start <strong className="font-bold text-[#0F172A]">without quitting</strong>
              —something you can <strong className="font-bold text-[#0F172A]">control</strong>{' '}
              when the job market gets loud.
            </p>
            <p className="pt-2 text-base font-bold text-[#EA580C] sm:text-lg">
              Hope is not a plan. A paycheck is not a backup.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <GlassCard className="mx-auto mt-10 max-w-3xl border-indigo-100 bg-gradient-to-br from-indigo-50/40 to-white p-8 text-left sm:p-10">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#4F46E5]">
              The mindset shift nobody talks about
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              Every successful engineer-turned-founder made{' '}
              <strong className="text-[#0F172A]">one internal shift</strong> before things
              clicked. It’s not your idea, your savings, or your network. In 3 hours we{' '}
              <strong className="text-[#0F172A]">name it</strong>, break it down, and show you
              how to make it.
            </p>
          </GlassCard>
        </Reveal>
      </SectionShell>

      {/* Solution + what they get */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>What changes after 3 live hours</h2>
        </Reveal>

        <Reveal>
          <GlassCard className="mx-auto mt-8 max-w-3xl border-[#E2E8F0] bg-white p-6 text-left sm:p-8">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#64748B]">
              This is not a motivational talk
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              No “believe in yourself” fluff. No overnight fairy tales. This is a{' '}
              <strong className="text-[#0F172A]">raw breakdown</strong> of why engineers with{' '}
              <strong className="text-[#0F172A]">10+ years</strong> make the{' '}
              <strong className="text-[#DC2626]">worst</strong> — and the{' '}
              <strong className="text-[#16A34A]">best</strong> — entrepreneurs. You leave
              knowing <strong className="text-[#0F172A]">which one you are</strong> and what to
              do about it.
            </p>
          </GlassCard>
        </Reveal>

        <Reveal>
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-left sm:p-8">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#0F172A]">
              What you will discover in 3 hours
            </p>
            <ul className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                <span>
                  The <strong className="text-[#0F172A]">5 biggest mistakes</strong> engineers
                  make when they try to start a business.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                <span>
                  Why your <strong className="text-[#0F172A]">engineering mindset</strong> can
                  secretly work against you — and how to rewire it.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                <span>
                  <strong className="text-[#0F172A]">Engineer vs founder thinking</strong>, side
                  by side — with real examples from someone who has been both.
                </span>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
            You walk out knowing{' '}
            <strong className="font-bold text-[#0F172A]">what to build</strong>,{' '}
            <strong className="font-bold text-[#0F172A]">who to sell to first</strong>, and{' '}
            <strong className="font-bold text-[#0F172A]">what to do week by week for 60 days</strong>
            .
          </p>
        </Reveal>
        <ul className="mx-auto mt-10 max-w-2xl list-none space-y-4 text-left text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
          <li className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <span className="mt-0.5 font-bold text-[#22C55E]" aria-hidden>
              •
            </span>
            <span>
              <strong className="font-bold text-[#0F172A]">Exact build target</strong> — you
              pick the offer, the scope, and the “no” list so you don’t ship the wrong
              product.
            </span>
          </li>
          <li className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <span className="mt-0.5 font-bold text-[#22C55E]" aria-hidden>
              •
            </span>
            <span>
              <strong className="font-bold text-[#0F172A]">First paying customer path</strong>{' '}
              — who to contact, what to say, how to name the price, how to close without
              begging.
            </span>
          </li>
          <li className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <span className="mt-0.5 font-bold text-[#22C55E]" aria-hidden>
              •
            </span>
            <span>
              <strong className="font-bold text-[#0F172A]">60-day execution plan</strong> —
              day-job sized weekly moves. No heroics. No vague “later.”
            </span>
          </li>
        </ul>
        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base font-bold text-[#0F172A] sm:text-lg">
            Execution is still on you. Guessing is not.
          </p>
        </Reveal>
        <div className="mx-auto mt-10 max-w-2xl">
          <p className="text-center text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#64748B]">
            What you get
          </p>
          <ul className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" strokeWidth={2.25} />
              <span>
                <strong className="font-bold text-[#0F172A]">Idea validation system</strong>{' '}
                — fast tests, clear kill rules
              </span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" strokeWidth={2.25} />
              <span>
                <strong className="font-bold text-[#0F172A]">First customer strategy</strong>{' '}
                — conversation → offer → payment
              </span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" strokeWidth={2.25} />
              <span>
                <strong className="font-bold text-[#0F172A]">60-day execution plan</strong>{' '}
                — what to do next, in plain steps
              </span>
            </li>
          </ul>
        </div>
      </SectionShell>

      {/* Authority */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>
            Your instructor has done what you want to do
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
            <strong className="text-[#0F172A]">Proof, not bio:</strong> I ship and I sell — the
            same stack you’re trying to build on nights and weekends.
          </p>
        </Reveal>
        <Reveal>
          <motion.div
            className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-xl sm:p-10 md:rounded-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
              <div className="shrink-0">
                <img
                  src="/speaker.png"
                  alt="Workshop host"
                  width={224}
                  height={224}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-44 rounded-xl border border-[#E2E8F0] object-cover shadow-lg sm:h-52 sm:w-52 md:h-56 md:w-56"
                />
              </div>
              <div className="w-full flex-1 text-left">
                <ul className="space-y-4 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                  <li className="flex gap-4">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]"
                      aria-hidden
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                    </span>
                    <span>
                      <strong className="font-bold text-[#0F172A]">Built 4 startups.</strong>{' '}
                      <strong className="font-bold text-[#0F172A]">
                        One is live with 100+ paying users.
                      </strong>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]"
                      aria-hidden
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                    </span>
                    <span>
                      <strong className="font-bold text-[#0F172A]">12 years</strong> shipping
                      code in the real world — not slide decks.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]"
                      aria-hidden
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                    </span>
                    <span>
                      <strong className="font-bold text-[#0F172A]">IIM Nagpur</strong> — post
                      grad. I care about what converts, not what sounds smart.
                    </span>
                  </li>
                </ul>
                <p className="mt-8 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                  I <strong className="text-[#0F172A]">failed twice</strong>, named what was
                  broken, fixed it, and turned it into a{' '}
                  <strong className="text-[#0F172A]">repeatable system</strong>. That system is
                  what this live workshop is —{' '}
                  <strong className="text-[#0F172A]">compressed into 3 hours for ₹199.</strong>
                </p>
              </div>
            </div>
          </motion.div>
        </Reveal>

        <Reveal>
          <WhatsAppProofMock />
        </Reveal>
      </SectionShell>

      {/* Price */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>
            {'\u20B9'}199 is smaller than <span className="text-[#DC2626]">the problem.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-md sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/40 via-transparent to-amber-50/30" />
            <div className="relative space-y-8 text-center">
              <p className="text-[0.9375rem] font-semibold leading-relaxed text-[#475569] sm:text-base">
                <strong className="font-bold text-[#0F172A]">
                  One Swiggy order runs ₹300–₹400. This is ₹199 — and you leave with a working
                  plan.
                </strong>
              </p>
              <p className="text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                You’re buying <strong className="text-[#0F172A]">a system you can run</strong>
                —not another “someday” tab on your laptop.
              </p>
              <p className="text-base font-bold text-[#EA580C] sm:text-lg">
                Tiny fee. Big leverage. No excuses left.
              </p>
              <div>
                <p className="text-5xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-6xl md:text-7xl">
                  {'\u20B9'}199
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Urgency (includes live format: 3h, no recording, cap) */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>
            {SEATS_TOTAL} seats. <span className="text-[#DC2626]">Then it’s closed.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { title: '3 hours, deep dive', Icon: Clock },
            { title: 'Live only (no recording)', Icon: Video },
            { title: `Cap: ${SEATS_TOTAL} people`, Icon: Users },
          ].map(({ title, Icon }) => (
            <Reveal key={title}>
              <GlassCard className="items-center justify-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#22C55E] ring-1 ring-[#E2E8F0]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <p className="mt-3 text-[0.9375rem] font-semibold leading-snug text-[#0F172A] sm:text-base">
                  {title}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <ul className="mx-auto mt-10 max-w-2xl list-none space-y-3 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
            <li>
              <strong className="font-bold text-[#0F172A]">No recording</strong> — on
              purpose. Show up or miss it.
            </li>
            <li>
              <strong className="font-bold text-[#0F172A]">Live room only</strong> — no
              “watch later” comfort.
            </li>
            <li>
              If you wait for “perfect timing,” you’ll still be{' '}
              <strong className="font-bold text-[#DC2626]">one salary away</strong> from
              panic.
            </li>
          </ul>
        </Reveal>
      </SectionShell>

      {/* Final CTA */}
      <SectionShell
        id="reserve-anchor"
        tone="alt"
        showDividerBefore
        className="scroll-mt-32 pb-12"
      >
        <Reveal>
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center shadow-md sm:p-14">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-50/50 via-transparent to-indigo-50/40" />
            <div className="relative flex flex-col items-center gap-4">
              <p className="text-xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-2xl">
                <span className="block">Pick your seat now—</span>
                <span className="mt-1 block text-[#DC2626]">
                  or wait until your job forces you to.
                </span>
              </p>
              <ReserveButton
                size="xl"
                className="mt-2 w-full max-w-md sm:w-auto sm:max-w-none"
              >
                Get My Seat Before It’s Full ({'\u20B9'}199)
              </ReserveButton>
              <p className="text-sm font-medium text-[#475569]">
                Takes 30 seconds. Instant access after payment.
              </p>
              <p className="text-sm font-semibold leading-snug text-[#EA580C]">
                <strong className="font-bold">{SEATS_TOTAL} seats max.</strong> Live only.{' '}
                No replay.
              </p>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      {/* FAQ */}
      <SectionShell tone="base" showDividerBefore className="pb-32 md:pb-24">
        <Reveal>
          <h2 className={h2}>FAQ</h2>
        </Reveal>
        <div className="mt-10">
          <FAQAccordion />
        </div>
      </SectionShell>
    </div>
  )
}
