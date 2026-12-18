import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'

const SWIPE_DISTANCE = 40

/** Card rotation, flipped by a click anywhere except links, or by a sideways swipe. */
export function useFlip() {
  // Half turns so far. Counting in both directions lets the card follow the swipe.
  const [turns, setTurns] = useState(0)
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)

  const flip = (direction: 1 | -1 = 1) => setTurns((current) => current + direction)

  const handlers = {
    onPointerDown(event: PointerEvent) {
      if (!event.isPrimary) return
      start.current = { x: event.clientX, y: event.clientY }
      swiped.current = false
    },
    onPointerUp(event: PointerEvent) {
      if (!event.isPrimary || !start.current) return
      const dx = event.clientX - start.current.x
      const dy = event.clientY - start.current.y
      start.current = null
      if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return
      swiped.current = true
      flip(dx > 0 ? 1 : -1)
    },
    onPointerCancel() {
      start.current = null
    },
    // The click a browser may send after a swipe must not flip back or open a link.
    onClickCapture(event: MouseEvent) {
      if (!swiped.current) return
      swiped.current = false
      event.preventDefault()
      event.stopPropagation()
    },
    onClick(event: MouseEvent) {
      if (!(event.target as Element).closest('a, button')) flip()
    },
  }

  return { turns, isBack: turns % 2 !== 0, flip, handlers }
}
