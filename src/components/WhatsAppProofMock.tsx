import type { ReactNode } from 'react'

/** Stylized WhatsApp-style story threads for the proof section. */
export function WhatsAppProofMock() {
  return (
    <div className="mx-auto mt-10 max-w-6xl">
      <p className="mb-2 text-center text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#64748B]">
        Messages that sound like this after people run the framework
      </p>
      <p className="mx-auto mb-6 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
        Different engineers, different timelines — same pattern:{' '}
        <strong className="font-semibold text-[#0F172A]">less panic</strong>,{' '}
        <strong className="font-semibold text-[#0F172A]">clear build</strong>,{' '}
        <strong className="font-semibold text-[#0F172A]">money outside salary</strong>.
      </p>

      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        <MiniChat
          initial="K"
          title="Karthik · Backend"
          subtitle="typing…"
          date="Tuesday"
        >
          <IncomingBubble time="9:41 PM">
            Bhai, honest update. We touched ~<strong>₹1L MRR</strong> last month on the B2B
            pilot. I keep refreshing the sheet like it’ll vanish.
          </IncomingBubble>
          <OutgoingBubble time="9:43 PM">
            Love it. What actually moved after the live framework?
          </OutgoingBubble>
          <IncomingBubble time="9:44 PM">
            I stopped polishing dead ideas. Sold ugly.             EMI used to sit on my chest 24/7 —
            now there’s a second engine. Wife asked how renewals work. First time it felt{' '}
            <span className="font-semibold text-[#0F172A]">real</span> at home, not a “side
            hobby”.
          </IncomingBubble>
        </MiniChat>

        <MiniChat
          initial="M"
          title="Meera · Staff eng"
          subtitle="online"
          date="Yesterday"
        >
          <IncomingBubble time="7:08 AM">
            Our BU did another “silent list” week. Old me would’ve doom-scrolled Slack all
            night.
          </IncomingBubble>
          <OutgoingBubble time="7:10 AM">
            What’s different this cycle?
          </OutgoingBubble>
          <IncomingBubble time="7:11 AM">
            Ran the first-customer sprint from the 60-day map. <strong>4 paid pilots</strong>{' '}
            now. Job’s still there — but I’m not one calendar invite from my whole month
            collapsing. That’s the life change.
          </IncomingBubble>
        </MiniChat>

        <MiniChat
          initial="R"
          title="Rohit · 9 YOE"
          subtitle="online"
          date="Friday"
        >
          <IncomingBubble time="11:22 PM">
            First rupee outside salary pinged at 2:31am. Only ₹15k — sounds stupid but I
            sat on the floor and cried.
          </IncomingBubble>
          <OutgoingBubble time="11:24 PM">
            Not stupid. What shifted day-to-day?
          </OutgoingBubble>
          <IncomingBubble time="11:26 PM">
            Parents stopped asking “when will you focus on family only”. There’s{' '}
            <span className="font-semibold text-[#0F172A]">proof</span> on UPI now. I sleep
            before 1am again. Bigger than the amount.
          </IncomingBubble>
        </MiniChat>
      </div>
    </div>
  )
}

function MiniChat({
  initial,
  title,
  subtitle,
  date,
  children,
}: {
  initial: string
  title: string
  subtitle: string
  date: string
  children: ReactNode
}) {
  return (
    <div
      className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[1.75rem] border-[8px] border-[#111827] bg-[#111827] shadow-xl shadow-slate-900/25 md:max-w-none"
      aria-label={`Sample chat: ${title}`}
    >
      <div className="flex items-center gap-2 bg-[#075E54] px-2.5 py-2 text-white">
        <span className="text-base leading-none opacity-90" aria-hidden>
          ‹
        </span>
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[0.6875rem] font-bold text-white/95"
          aria-hidden
        >
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.8125rem] font-semibold leading-tight">{title}</p>
          <p className="truncate text-[0.5625rem] leading-tight text-white/75">{subtitle}</p>
        </div>
        <span className="text-sm text-white/70" aria-hidden>
          ⋮
        </span>
      </div>

      <div
        className="min-h-[280px] space-y-2 px-2 py-2.5 sm:min-h-[300px]"
        style={{
          backgroundColor: '#ECE5DD',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4cfc4' fill-opacity='0.35'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        <div className="flex justify-center">
          <span className="rounded-md bg-white/90 px-2 py-0.5 text-[0.5625rem] font-medium text-[#54656F] shadow-sm">
            {date}
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

function IncomingBubble({
  children,
  time,
}: {
  children: ReactNode
  time: string
}) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[92%] rounded-md rounded-tl-none bg-white px-2 py-1.5 shadow-sm ring-1 ring-black/[0.04]">
        <p className="text-[0.75rem] leading-[1.42] text-[#111827]">{children}</p>
        <p className="mt-0.5 text-right text-[0.5625rem] tabular-nums text-[#667781]">
          {time}
        </p>
      </div>
    </div>
  )
}

function OutgoingBubble({
  children,
  time,
}: {
  children: ReactNode
  time: string
}) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[92%] rounded-md rounded-tr-none bg-[#DCF8C6] px-2 py-1.5 shadow-sm ring-1 ring-black/[0.04]">
        <p className="text-[0.75rem] leading-[1.42] text-[#111827]">{children}</p>
        <div className="mt-0.5 flex items-center justify-end gap-1 text-[0.5625rem] tabular-nums text-[#667781]">
          <span>{time}</span>
          <span className="text-[#53BDEB]" aria-hidden>
            ✓✓
          </span>
        </div>
      </div>
    </div>
  )
}
