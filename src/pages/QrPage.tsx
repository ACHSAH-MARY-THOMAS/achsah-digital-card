import { useState } from 'react'
import character from '../assets/character.png'
import { QrTile } from '../components/QrTile'
import { CARD_PATH, cardUrl } from '../lib/cardUrl'
import { displayUrl } from '../lib/displayUrl'

/**
 * The first page: the permanent QR code with the character leaning on it. Phones
 * scan it. Anyone already on this screen can click it: its link appears on the QR
 * code and opens the business card. Clicking again hides the link.
 */
export function QrPage() {
  const [showLink, setShowLink] = useState(false)

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <div className="w-[min(62vw,48svh,24rem)]">
        {/* Room for the part of the character above the QR code. */}
        <div className="pt-[85%]" />
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowLink(!showLink)}
            aria-expanded={showLink}
            aria-label="QR code for my business card. Click to show its link"
            className="block w-full rounded-[10%]"
          >
            <QrTile url={cardUrl} label="QR code that opens my business card" />
          </button>
          <img
            src={character}
            alt="Illustration of Achsah pointing at the QR code"
            width={380}
            height={530}
            draggable={false}
            // The desk line is 337px down the 530px image.
            className="pointer-events-none absolute top-0 left-[-29.6%] h-auto w-[93.7%] max-w-none -translate-y-[63.8%]"
          />
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex items-center justify-center p-[6%]"
          >
            {showLink && (
              <a
                href={CARD_PATH}
                className="pointer-events-auto rounded-xl bg-night px-4 py-3 text-center text-sm font-semibold text-azure underline underline-offset-4 shadow-lg hover:text-white sm:text-base"
              >
                {displayUrl(cardUrl)}
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
