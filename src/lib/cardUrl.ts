import { profile } from '../config/profile'

/** Path of the business card page. The first page shows only the QR code. */
export const CARD_PATH = '/card'

/** False for addresses a visitor's phone couldn't open, such as localhost. */
function isPublicUrl(value: string | undefined): value is string {
  if (!value || !URL.canParse(value)) return false
  const { protocol, hostname } = new URL(value)
  const isPrivate =
    !hostname.includes('.') ||
    /\.(localhost|local)$/.test(hostname) ||
    /^(0|10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(hostname)
  return /^https?:$/.test(protocol) && !isPrivate
}

const configured = import.meta.env.VITE_PUBLIC_CARD_URL

/** Public address of the card page: what the permanent QR code opens. */
export const cardUrl = new URL(CARD_PATH, isPublicUrl(configured) ? configured : profile.siteUrl).href
