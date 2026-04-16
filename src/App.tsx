import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  Calendar,
  Check,
  Clock,
  Code2,
  Layers,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Video,
  X,
} from 'lucide-react'
import { CountdownTimer } from './components/CountdownTimer'
import { FAQAccordion } from './components/FAQAccordion'
import { GlassCard } from './components/GlassCard'
import { HeroVisual } from './components/HeroVisual'
import { PageBackground } from './components/PageBackground'
import { Reveal } from './components/Reveal'
import { ReserveButton } from './components/ReserveButton'
import { SeatsLeft } from './components/SeatsLeft'
import { SectionCTA } from './components/SectionCTA'
import { SectionImage } from './components/SectionImage'
import { SiteChrome } from './components/SiteChrome'
import { StickyMobileCTA } from './components/StickyMobileCTA'
import { SEATS_LEFT } from './constants'
import { staggerContainer } from './lib/motion'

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
        className={`relative z-10 ${bg} px-6 py-20 ${className}`}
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
        className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center pt-24 pb-20 sm:pt-28"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-[0.8125rem] font-semibold leading-normal text-[#475569] shadow-sm sm:text-sm"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                Live Workshop • Limited Seats
              </motion.span>

              <motion.h1
                className="text-balance text-center text-[clamp(1.875rem,4.2vw+0.5rem,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A] sm:leading-[1.06]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                ₹20–40 LPA Software Engineers Are Not Safe Anymore
              </motion.h1>

              <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-[1.6] text-[#475569] sm:text-xl sm:leading-[1.55]">
                In the next 60 days, learn how to validate a real idea and get
                your first paying customer — without quitting your job
              </p>

              <p className="mt-5 text-base font-bold tracking-tight text-[#EA580C] sm:text-lg">
                Only {SEATS_LEFT} seats left
              </p>

              <div className="mx-auto mt-8 w-full max-w-md space-y-6">
                <CountdownTimer />
                <SeatsLeft />
                <div className="flex flex-col items-center gap-2">
                  <ReserveButton
                    size="xl"
                    className="w-full max-w-md lg:w-auto lg:max-w-none"
                  >
                    {'\uD83D\uDC49'} Reserve Your Seat for {'\u20B9'}199
                  </ReserveButton>
                  <p className="text-sm font-medium leading-normal text-[#475569]">
                    Instant access after payment
                  </p>
                  <p className="text-sm font-semibold leading-snug text-[#EA580C]">
                    Only 50 seats. No recording. Live only.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="flex w-full max-w-lg flex-col gap-6 lg:max-w-none">
            <SectionImage
              src="/section-hero.png"
              alt="Software professional at a desk reflecting on career stability and next steps"
              priority
              className="max-w-none"
            />
            <HeroVisual />
          </div>
        </div>
      </SectionShell>

      {/* Problem */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>You did everything right. Still not safe.</h2>
        </Reveal>
        <SectionImage
          src="/section-problem.png"
          alt="Single income risk: bills, family, and career uncertainty resting on one pillar"
          className="mt-8"
        />
        <motion.ul
          className="mt-10 grid gap-8 sm:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {[
            { t: '10+ years experience', Icon: Briefcase },
            { t: 'High salary', Icon: TrendingUp },
            { t: 'Strong technical skills', Icon: Code2 },
          ].map(({ t, Icon }) => (
            <motion.li
              key={t}
              className="h-full"
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.42 },
                },
              }}
            >
              <GlassCard className="items-center justify-center text-center">
                <Icon className="mx-auto h-10 w-10 text-[#EA580C]" strokeWidth={1.75} />
                <span className="mt-3 text-[0.9375rem] font-semibold leading-snug text-[#0F172A] sm:text-base">
                  {t}
                </span>
              </GlassCard>
            </motion.li>
          ))}
        </motion.ul>
        <motion.div
          className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#EDE4D4] bg-[#FFFDF5] p-8 shadow-xl sm:p-10"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-4 text-left text-[0.9375rem] leading-[1.65] sm:text-lg sm:leading-[1.6]">
            <p className="text-sm font-medium text-[#64748B] sm:text-[0.9375rem]">
              And yet…
            </p>
            <p className="font-bold leading-snug text-[#0F172A] sm:text-lg">
              {'\uD83D\uDC49'} One decision from your company can wipe it all
              out.
            </p>
            <p className="font-bold leading-snug text-[#DC2626] sm:text-lg">
              Layoffs are not just for juniors anymore.
            </p>
            <p className="text-[#475569]">Your real problem is not skill.</p>
            <p className="font-bold leading-snug text-[#0F172A] sm:text-lg">
              It’s that your entire life depends on ONE income source.
            </p>
            <p className="text-[#475569]">EMI. Rent. Family.</p>
            <p className="font-bold leading-snug text-[#EA580C] sm:text-lg">
              One hit → everything shakes.
            </p>
          </div>
        </motion.div>
        <SectionCTA />
      </SectionShell>

      {/* Shift */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>Coding is not your safety net anymore</h2>
        </Reveal>
        <SectionImage
          src="/section-shift.png"
          alt="Career pivot: moving from endless certs to a growth path you control"
          className="mt-8"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <GlassCard className="h-full">
              <p className="mb-6 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                You don’t need:
              </p>
              <ul className="flex flex-1 flex-col justify-center space-y-4 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                {[
                  'another framework',
                  'another certification',
                  'another promotion',
                ].map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBD5E1]" />
                    {x}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
          <Reveal>
            <GlassCard className="h-full border-emerald-100 bg-gradient-to-br from-emerald-50/50 to-white">
              <p className="mb-6 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#16A34A]">
                You need:
              </p>
              <p className="text-lg font-bold leading-snug tracking-tight text-[#0F172A] sm:text-xl sm:leading-snug">
                {'\uD83D\uDC49'} a second income stream that you control
              </p>
              <p className="mt-8 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                Not someday.
              </p>
              <p className="mt-2 text-[0.9375rem] font-semibold leading-snug text-[#0F172A] sm:text-base">
                Before it’s forced on you.
              </p>
            </GlassCard>
          </Reveal>
        </div>
        <SectionCTA />
      </SectionShell>

      {/* What you'll learn */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>What you’ll walk away with (no fluff)</h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
            After this 3-hour live session, you will have:
          </p>
        </Reveal>
        <SectionImage
          src="/section-learn.png"
          alt="Execution roadmap: validated idea, first customer, and a 60-day blueprint"
          className="mt-8"
        />
        <motion.div
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
        >
          {[
            {
              t: 'A validated idea framework (no guessing)',
              Icon: Target,
            },
            {
              t: 'A step-by-step plan to get your first customer',
              Icon: Users,
            },
            { t: 'A 60-day execution blueprint', Icon: Calendar },
            {
              t: 'Clear understanding of what to build',
              Icon: Layers,
            },
            { t: 'What NOT to build', Icon: X },
            { t: 'How to sell before building', Icon: ShoppingCart },
          ].map(({ t, Icon }) => (
            <motion.div
              key={t}
              className="h-full"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.42 } },
              }}
            >
              <GlassCard className="flex-row items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#22C55E] ring-1 ring-[#E2E8F0]">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="text-[0.9375rem] font-medium leading-snug text-[#0F172A] sm:text-base">
                  {t}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
        <Reveal>
          <div className="mx-auto mt-12 max-w-2xl space-y-3 text-center text-[0.9375rem] font-semibold leading-relaxed sm:text-base">
            <p className="font-medium text-[#475569]">No theory. No motivation.</p>
            <p className="text-[#0F172A]">
              {'\uD83D\uDC49'} Just execution.
            </p>
          </div>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Authority */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>Why listen to me?</h2>
        </Reveal>
        <SectionImage
          src="/section-authority.png"
          alt="Live workshop mentor presenting frameworks to a focused small group"
          className="mt-8"
        />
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
                  {[
                    '12 years as a software engineer',
                    'Post Graduate from IIM Nagpur (Product & Brand Management)',
                    'Built 4 startups',
                    '1 currently running with 100+ paying users',
                  ].map((line) => (
                    <li key={line} className="flex gap-4">
                      <span
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A] ring-1 ring-[#BBF7D0]"
                        aria-hidden
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-[0.9375rem] font-bold leading-snug text-[#0F172A] sm:text-lg sm:leading-snug">
                  I’m not teaching from YouTube. I’m showing what actually works.
                </p>
              </div>
            </div>
          </motion.div>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Webinar */}
      <SectionShell tone="alt" showDividerBefore>
        <Reveal>
          <h2 className={h2}>This is not a casual webinar</h2>
        </Reveal>
        <SectionImage
          src="/section-webinar.png"
          alt="Live-only deep-dive session: camera on, no recording, limited seats"
          className="mt-8"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            { title: 'Duration: 3 Hours (Deep dive)', Icon: Clock },
            { title: 'Format: Live only (no recording)', Icon: Video },
            { title: 'Seats: Limited to 50 people', Icon: Users },
          ].map(({ title, Icon }) => (
            <Reveal key={title}>
              <GlassCard className="items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#22C55E] ring-1 ring-[#E2E8F0]">
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </span>
                <p className="mt-4 text-[0.9375rem] font-semibold leading-snug text-[#0F172A] sm:text-base">
                  {title}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-10 max-w-xl text-center text-[0.9375rem] font-semibold leading-snug text-[#EA580C] sm:text-base">
            {'\uD83D\uDC49'} If you join, you commit.
          </p>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Price */}
      <SectionShell tone="base" showDividerBefore>
        <Reveal>
          <h2 className={h2}>This is not a ₹10,000 course</h2>
        </Reveal>
        <SectionImage
          src="/section-pricing.png"
          alt="Small investment for clarity and execution versus everyday trivial spends"
          className="mt-8"
        />
        <Reveal>
          <div className="relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-md sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/40 via-transparent to-amber-50/30" />
            <div className="relative space-y-10 text-center">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-[#64748B]">
                  You’re not paying for
                </p>
                <ul className="mt-4 space-y-2 text-[0.9375rem] text-[#475569] sm:text-base">
                  {['motivation', 'theory', 'recycled content'].map((x) => (
                    <li
                      key={x}
                      className="flex items-center justify-center gap-2"
                    >
                      <span className="text-red-500" aria-hidden>
                        ×
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-[#16A34A]">
                  You’re paying for
                </p>
                <p className="mt-4 text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
                  {'\uD83D\uDC49'} clarity + execution plan
                </p>
              </div>
              <div>
                <p className="text-5xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-6xl md:text-7xl">
                  {'\u20B9'}199
                </p>
                <p className="mt-6 text-[0.9375rem] font-medium leading-relaxed text-[#475569] sm:text-base">
                  {'\uD83D\uDC49'} One bad Swiggy order costs more.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ReserveButton
                  size="xl"
                  className="w-full max-w-md sm:w-auto sm:max-w-none"
                >
                  {'\uD83D\uDC49'} Reserve Your Seat
                </ReserveButton>
                <p className="text-sm font-medium text-[#475569]">
                  Instant access after payment
                </p>
                <p className="text-sm font-semibold text-[#EA580C]">
                  Only 50 seats. No recording. Live only.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Urgency */}
      <SectionShell tone="alt" showDividerBefore>
        <SectionImage
          src="/section-urgency.png"
          alt="Selective experience for engineers ready to commit—not casual browsers"
          className="mb-8"
        />
        <Reveal>
          <GlassCard
            className="mx-auto max-w-3xl border-amber-100 bg-gradient-to-br from-amber-50/60 to-white"
            hover={false}
          >
            <h2 className="text-center text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl sm:leading-tight">
              This is not for everyone
            </h2>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              This is for engineers who:
            </p>
            <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
              <li>• feel something is off about job security</li>
              <li>• know they should start something</li>
              <li>• but haven’t taken action</li>
            </ul>
            <p className="mt-8 text-[0.9375rem] font-semibold leading-snug text-rose-600 sm:text-base">
              If you’re “just exploring”
            </p>
            <p className="mt-2 text-[0.9375rem] font-semibold leading-snug text-[#EA580C] sm:text-base">
              {'\uD83D\uDC49'} skip this
            </p>
          </GlassCard>
        </Reveal>
        <SectionCTA />
      </SectionShell>

      {/* Final CTA */}
      <SectionShell
        id="reserve-anchor"
        tone="base"
        showDividerBefore
        className="scroll-mt-32 pb-12"
      >
        <Reveal>
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center shadow-md sm:p-14">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-50/50 via-transparent to-indigo-50/40" />
            <div className="relative flex flex-col items-center gap-2">
              <ReserveButton
                size="xl"
                className="w-full max-w-md sm:w-auto sm:max-w-none"
              >
                {'\uD83D\uDC49'} Reserve Your Seat for {'\u20B9'}199
              </ReserveButton>
              <p className="text-sm font-medium text-[#475569]">
                Instant access after payment
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569] sm:text-base">
                50 seats only. Once full, registrations close.
              </p>
              <p className="text-sm font-semibold leading-snug text-[#EA580C]">
                Only 50 seats. No recording. Live only.
              </p>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      {/* FAQ */}
      <SectionShell tone="alt" showDividerBefore className="pb-32 md:pb-24">
        <Reveal>
          <h2 className={h2}>FAQ</h2>
        </Reveal>
        <SectionImage
          src="/section-faq.png"
          alt="Common questions about the live workshop, recordings, and who it is for"
          className="mt-8 max-w-2xl"
        />
        <div className="mt-10">
          <FAQAccordion />
        </div>
        <SectionCTA />
      </SectionShell>
    </div>
  )
}
