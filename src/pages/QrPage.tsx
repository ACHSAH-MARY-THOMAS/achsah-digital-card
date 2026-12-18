import { useState } from 'react'
import { QrTile } from '../components/QrTile'
import { CARD_PATH, cardUrl } from '../lib/cardUrl'
import { displayUrl } from '../lib/displayUrl'

/**
 * The first page: only the permanent QR code. Phones scan it. Anyone already on
 * this screen can click it to get its link, which opens the business card.
 */
export function QrPage() {
  const [showLink, setShowLink] = useState(false)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-4">
      <button
        type="button"
        onClick={() => setShowLink(true)}
        aria-expanded={showLink}
        aria-label="QR code for my business card. Click to show its link"
        className="w-[min(78vw,62svh,26rem)] rounded-[10%]"
      >
        <QrTile url={cardUrl} label="QR code that opens my business card" />
      </button>
      {/* Always takes up its space, so the QR code doesn't move when the link appears. */}
      <p aria-live="polite" className="flex min-h-12 items-center">
        {showLink && (
          <a
            href={CARD_PATH}
            className="rounded-xl px-3 py-2 text-center text-lg font-semibold text-azure underline underline-offset-4 hover:text-white"
          >
            {displayUrl(cardUrl)}
          </a>
        )}
      </p>
    </main>
  )
}
