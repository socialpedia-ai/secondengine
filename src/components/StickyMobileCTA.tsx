import { ReserveButton } from './ReserveButton'

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="border-t border-[#E2E8F0] bg-white/95 px-6 py-3 shadow-[0_-4px_24px_rgba(15,23,42,0.06)] backdrop-blur-md">
        <ReserveButton size="md" className="w-full max-w-none">
          {'\uD83D\uDC49'} Reserve Your Seat for {'\u20B9'}199
        </ReserveButton>
        <p className="mt-2 text-center text-xs font-medium text-[#64748B]">
          Instant access after payment
        </p>
      </div>
    </div>
  )
}
