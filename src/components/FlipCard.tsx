import { RotateCw } from 'lucide-react'
import { useFlip } from '../hooks/useFlip'
import { CardBack } from './CardBack'
import { CardFront } from './CardFront'

export function FlipCard({ cardUrl }: { cardUrl: string | null }) {
  const { turns, isBack, flip, handlers } = useFlip()

  return (
    <div className="w-card max-w-full">
      <div className="card-scene" {...handlers}>
        <div className="card-inner" style={{ transform: `rotateY(${turns * 180}deg)` }}>
          {/* The hidden side is inert so it can't be clicked, focused or read out. */}
          <div className="card-face" inert={isBack}>
            <CardFront cardUrl={cardUrl} />
          </div>
          <div className="card-face card-face-back" inert={!isBack}>
            <CardBack />
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => flip()}
        className="mx-auto mt-3 flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-sky transition-colors hover:bg-white/10"
      >
        <RotateCw aria-hidden className="size-4" />
        Tap or swipe the card to see the {isBack ? 'front' : 'back'}
      </button>
    </div>
  )
}
