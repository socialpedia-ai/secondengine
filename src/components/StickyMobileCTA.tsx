import { ReserveButton } from './ReserveButton'
import { SEATS_TOTAL } from '../constants'

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="border-t border-[#E2E8F0] bg-white/95 px-6 py-3 shadow-[0_-4px_24px_rgba(15,23,42,0.06)] backdrop-blur-md">
        <ReserveButton size="md" className="w-full max-w-none">
          Get My Seat Before It’s Full ({'\u20B9'}199)
        </ReserveButton>
        <p className="mt-2 text-center text-xs font-medium leading-snug text-[#64748B]">
          Only {SEATS_TOTAL} seats — closes when full · Live only
        </p>
      </div>
    </div>
  )
}
