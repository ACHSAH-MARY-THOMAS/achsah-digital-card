import { Globe, Mail } from 'lucide-react'
import { profile } from '../config/profile'
import { LinkedInIcon } from './LinkedInIcon'
import { QrTile } from './QrTile'

const withoutProtocol = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

const contacts = [
  { icon: Mail, label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { icon: LinkedInIcon, label: 'LinkedIn', text: withoutProtocol(profile.linkedin), href: profile.linkedin },
  { icon: Globe, label: 'Portfolio', text: withoutProtocol(profile.portfolio), href: profile.portfolio },
]

export function CardBack() {
  return (
    <div className="flex h-full flex-col gap-4 p-5">
      <div>
        <h2 className="text-2xl leading-tight font-extrabold tracking-tight">{profile.fullName}</h2>
        <p className="mt-1 font-medium text-sky">{profile.title}</p>
      </div>

      <ul className="-mx-2">
        {contacts.map(({ icon: Icon, label, text, href }) => (
          <li key={label}>
            <a
              href={href}
              draggable={false}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              className="flex min-h-12 items-center gap-3 rounded-xl px-2 py-1 transition-colors hover:bg-white/10"
            >
              <Icon className="size-5 shrink-0 text-sky" />
              <span className="min-w-0">
                <span className="block text-xs text-white/70">{label}</span>
                <span className="block text-[clamp(0.8rem,4vw,0.875rem)] font-medium break-words">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
        {profile.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-sky/50 bg-sky/10 px-3 py-1 text-sm font-semibold"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-4 rounded-2xl bg-panel p-3">
        <div className="w-[46%] shrink-0">
          <QrTile url={profile.portfolio} label="QR code that opens Achsah's portfolio" />
        </div>
        <p className="text-lg leading-snug font-bold text-balance">Scan to see my portfolio</p>
      </div>
    </div>
  )
}
