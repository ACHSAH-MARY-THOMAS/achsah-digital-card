import { Copy, Download, ExternalLink, Link, Share2, UserPlus } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { useRef } from 'react'
import { profile } from '../config/profile'
import { downloadBlob } from '../lib/download'
import { buildVCard } from '../lib/vcard'
import { LinkedInIcon } from './LinkedInIcon'

const NOT_ONLINE = 'Available once the card is online'

const base =
  'flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-center text-sm font-semibold transition-colors'
const primary = `${base} bg-sky text-night hover:bg-white`
const secondary = `${base} border border-white/20 bg-white/5 hover:bg-white/15`
const icon = 'size-5 shrink-0'

interface Props {
  cardUrl: string | null
  notify: (text: string) => void
}

export function CardActions({ cardUrl, notify }: Props) {
  const qrCanvas = useRef<HTMLCanvasElement>(null)

  async function copy(text: string, success: string) {
    try {
      await navigator.clipboard.writeText(text)
      notify(success)
    } catch {
      notify(`Couldn't copy. Here it is: ${text}`)
    }
  }

  function copyLink() {
    if (!cardUrl) return notify(NOT_ONLINE)
    return copy(cardUrl, 'Card link copied')
  }

  async function share() {
    if (!cardUrl) return notify(NOT_ONLINE)
    // Desktop browsers may have a share dialog too, but copying is more useful there.
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (isTouchDevice && navigator.share) {
      try {
        await navigator.share({ title: `${profile.fullName} | ${profile.title}`, url: cardUrl })
        return
      } catch (error) {
        // Closing the share sheet isn't a failure.
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    await copyLink()
  }

  function saveContact() {
    downloadBlob(new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' }), 'achsah-mary-thomas.vcf')
    notify('Contact file downloaded')
  }

  function downloadQr() {
    if (!cardUrl) return notify(NOT_ONLINE)
    qrCanvas.current?.toBlob((blob) => {
      if (!blob) return notify("Couldn't create the QR image")
      downloadBlob(blob, 'achsah-digital-card-qr.png')
      notify('QR code downloaded')
    }, 'image/png')
  }

  return (
    <section aria-label="Actions" className="grid w-card max-w-full grid-cols-2 gap-3">
      <button type="button" className={primary} onClick={saveContact}>
        <UserPlus aria-hidden className={icon} />
        Save contact
      </button>
      <button type="button" className={primary} onClick={share}>
        <Share2 aria-hidden className={icon} />
        Share card
      </button>
      <a className={`${secondary} col-span-2`} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        <LinkedInIcon className={icon} />
        Connect on LinkedIn
      </a>
      <a className={secondary} href={profile.portfolio} target="_blank" rel="noopener noreferrer">
        <ExternalLink aria-hidden className={icon} />
        Visit portfolio
      </a>
      <button type="button" className={secondary} onClick={downloadQr}>
        <Download aria-hidden className={icon} />
        Download card QR
      </button>
      <button type="button" className={secondary} onClick={() => copy(profile.email, 'Email address copied')}>
        <Copy aria-hidden className={icon} />
        Copy email
      </button>
      <button type="button" className={secondary} onClick={copyLink}>
        <Link aria-hidden className={icon} />
        Copy link
      </button>
      {cardUrl && (
        <div hidden>
          <QRCodeCanvas
            ref={qrCanvas}
            value={cardUrl}
            size={1024}
            level="M"
            marginSize={4}
            fgColor="#0b1030"
            bgColor="#ffffff"
          />
        </div>
      )}
    </section>
  )
}
