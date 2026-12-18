import { useId } from 'react'

const UPPER = 'M405 0C345 92 262 100 178 128 98 156 38 184 0 226'
const LOWER = 'M585 0C512 108 418 124 318 120 168 114 72 214 0 335'

/** One glowing ribbon. Glow comes from layered strokes, which stay smooth while the card turns. */
function Wave({ className }: { className: string }) {
  const id = useId()
  const line = `${id}-line`
  const fill = `${id}-fill`
  return (
    <svg viewBox="0 0 585 335" className={`absolute h-auto ${className}`}>
      <defs>
        <linearGradient id={line} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0a4bd6" stopOpacity="0.5" />
          <stop offset="0.35" stopColor="#1ab8ff" />
          <stop offset="0.6" stopColor="#0b62f0" />
          <stop offset="0.85" stopColor="#3fd0ff" />
          <stop offset="1" stopColor="#0a4bd6" />
        </linearGradient>
        <linearGradient id={fill} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0334a8" stopOpacity="0.15" />
          <stop offset="0.36" stopColor="#0a8dff" stopOpacity="0.75" />
          <stop offset="0.52" stopColor="#0334a8" stopOpacity="0.35" />
          <stop offset="0.72" stopColor="#12a5ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#0334a8" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path d={`${UPPER}V335C72 214 168 114 318 120 418 124 512 108 585 0Z`} fill={`url(#${fill})`} />
      {[UPPER, LOWER].map((path) => (
        <g key={path} fill="none" stroke={`url(#${line})`}>
          <path d={path} strokeWidth="14" opacity="0.12" />
          <path d={path} strokeWidth="7" opacity="0.25" />
          <path d={path} strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  )
}

/** Dark background with blue waves in two corners, shared by both sides of the card. */
export function CardBackdrop() {
  return (
    <div aria-hidden className="card-backdrop">
      <Wave className="top-0 left-0 w-[26%] sm:w-[37.5%]" />
      <Wave className="right-0 bottom-0 w-[26%] rotate-180 sm:w-[33%]" />
    </div>
  )
}
