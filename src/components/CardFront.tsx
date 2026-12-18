import { CodeXml, Laptop, Mail } from 'lucide-react'
import character from '../assets/character.png'
import scanIt from '../assets/scan-it.png'
import { profile } from '../config/profile'
import { displayUrl } from '../lib/displayUrl'
import { CardBackdrop } from './CardBackdrop'
import { CardName } from './CardName'
import { LinkedInIcon } from './LinkedInIcon'
import { QrTile } from './QrTile'

const external = { target: '_blank', rel: 'noopener noreferrer', draggable: false }

/**
 * Sizes are in cqw (1% of the card's width), so the card scales as one piece.
 * Landscape from the sm breakpoint up, portrait on phones to keep text readable.
 */
export function CardFront() {
  return (
    <>
      <CardBackdrop />

      <div className="absolute top-[8cqw] left-[7cqw] sm:top-[20.2cqw] sm:left-[7cqw]">
        <CardName as="h1" className="text-[8.8cqw] sm:text-[4.9cqw]" />
        <div className="mt-[3cqw] h-[0.9cqw] w-[24cqw] rounded-full bg-linear-to-r from-azure to-transparent sm:mt-[1.7cqw] sm:h-[0.45cqw] sm:w-[14cqw]" />
        <p className="mt-[3.5cqw] flex items-center gap-[2.5cqw] text-[5cqw] font-medium whitespace-nowrap sm:mt-[2.6cqw] sm:gap-[1.7cqw] sm:text-[3.1cqw]">
          <CodeXml aria-hidden className="size-[7cqw] shrink-0 text-azure sm:size-[4.9cqw]" />
          {profile.title}
        </p>
        <ul className="mt-[3.5cqw] border-l-[0.7cqw] border-azure pl-[3.5cqw] text-[max(4cqw,0.75rem)] sm:mt-[3.6cqw] sm:border-l-[0.27cqw] sm:pl-[3cqw] sm:text-[2.25cqw]">
          {[
            { icon: Mail, text: profile.email, href: `mailto:${profile.email}`, props: { draggable: false } },
            { icon: LinkedInIcon, text: displayUrl(profile.linkedin), href: profile.linkedin, props: external },
          ].map(({ icon: Icon, text, href, props }) => (
            <li key={href}>
              <a
                href={href}
                {...props}
                className="flex h-[11.5cqw] items-center gap-[3cqw] whitespace-nowrap hover:text-azure sm:h-[5.4cqw] sm:gap-[2cqw]"
              >
                <Icon className="size-[6.5cqw] shrink-0 text-azure sm:size-[4cqw]" />
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Illustration and QR code, placed in percentages so the hand always meets the frame. */}
      <div className="qr-scene absolute top-[59cqw] left-[8cqw] w-[84cqw] sm:top-[2.2cqw] sm:left-[56.1cqw] sm:w-[41.3cqw]">
        <svg
          aria-hidden
          viewBox="0 0 43 83"
          className="absolute top-[7.5%] left-[-2.8%] w-[6.6%] fill-azure"
        >
          <path d="m18 3 8-3 17 29-4 2ZM0 41l2-9 33 13-2 5ZM17 78l17-15 3 3-15 17Z" />
        </svg>
        <a
          href={profile.portfolio}
          {...external}
          aria-label="Open my portfolio"
          className="absolute top-[42.4%] left-[18.1%] w-[61%] rounded-[10%]"
        >
          <QrTile url={profile.portfolio} label="QR code that opens my portfolio" />
        </a>
        <img
          src={character}
          alt="Illustration of Achsah pointing at the QR code"
          width={380}
          height={530}
          draggable={false}
          className="pointer-events-none absolute top-0 left-0 h-auto w-[57.2%]"
        />
        <img
          src={scanIt}
          alt="Scan it!"
          width={320}
          height={234}
          draggable={false}
          // The clip hides a stray mark along the image's bottom edge.
          className="pointer-events-none absolute top-[14.2%] left-[53%] h-auto w-[47%] [clip-path:inset(0_0_2.5%_0)]"
        />
        <a
          href={profile.portfolio}
          {...external}
          className="absolute top-[93.5%] left-[48.5%] flex -translate-x-1/2 items-center gap-[2cqw] py-[1.5cqw] text-[5.4cqw] whitespace-nowrap hover:text-azure"
        >
          <Laptop aria-hidden className="size-[8cqw] shrink-0 text-azure" />
          {displayUrl(profile.portfolio)}
        </a>
      </div>
    </>
  )
}
