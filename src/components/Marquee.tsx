import { content } from '@/lib/content'

const BASE_ITEMS = content.marquee.items
const ITEMS = [...BASE_ITEMS, ...BASE_ITEMS, ...BASE_ITEMS, ...BASE_ITEMS]

export default function Marquee() {
  return (
    <div className="overflow-hidden border-t border-b border-[var(--line)] py-4">
      <div className="marquee-animate flex gap-0 w-max">
        {ITEMS.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 font-display uppercase text-[clamp(36px,5.5vw,72px)] leading-none whitespace-nowrap text-fg/[.18] px-8"
          >
            {item}
            <span className="text-accent/60 text-xl">●</span>
          </span>
        ))}
      </div>
    </div>
  )
}
