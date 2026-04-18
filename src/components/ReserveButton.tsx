import { CHECKOUT_URL } from '../constants'

type Props = {
  children: React.ReactNode
  size?: 'md' | 'lg' | 'xl'
  className?: string
  /** Defaults to Razorpay checkout */
  href?: string
}

const sizeClasses = {
  md: 'min-h-[44px] px-6 py-3 text-[0.9375rem] font-semibold',
  lg: 'min-h-[48px] px-8 py-3.5 text-[0.9375rem] font-semibold',
  xl: 'min-h-[52px] px-10 py-4 text-[0.9375rem] font-semibold sm:text-[1.0625rem]',
}

export function ReserveButton({
  children,
  size = 'lg',
  className = '',
  href = CHECKOUT_URL,
}: Props) {
  return (
    <a
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      className={[
        'relative inline-flex w-auto max-w-none shrink-0 items-center justify-center gap-2 rounded-2xl text-balance font-semibold tracking-tight text-[#052e16] whitespace-normal',
        'bg-[#22C55E] shadow-md shadow-emerald-500/25',
        'ring-2 ring-[#22C55E]/30 ring-offset-2 ring-offset-[#F8FAFC]',
        'transition-[transform,box-shadow] duration-200 ease-out',
        'hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgba(34,197,94,0.45),0_0_0_1px_rgba(34,197,94,0.2)]',
        'active:scale-[0.99]',
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/30 to-transparent opacity-50"
        aria-hidden
      />
      <span className="pointer-events-none relative z-[1]">{children}</span>
    </a>
  )
}
