import { Globe, Mail } from 'lucide-react'
import { profile } from '../config/profile'
import { CardBackdrop } from './CardBackdrop'
import { CardName } from './CardName'
import { LinkedInIcon } from './LinkedInIcon'

const links = [
  { icon: Mail, text: 'Email me', href: `mailto:${profile.email}` },
  { icon: LinkedInIcon, text: 'LinkedIn', href: profile.linkedin },
  { icon: Globe, text: 'Portfolio', href: profile.portfolio },
]

export function CardBack() {
  return (
    <>
      <CardBackdrop />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <CardName as="h2" className="text-[8.8cqw] sm:text-[5.6cqw]" />
        <p className="mt-[3cqw] text-[5cqw] font-medium sm:mt-[1.5cqw] sm:text-[2.6cqw]">{profile.title}</p>

        <ul
          aria-label="Technologies"
          className="mt-[12cqw] flex flex-wrap justify-center gap-[3cqw] px-[10cqw] sm:mt-[5cqw] sm:gap-[1.6cqw]"
        >
          {profile.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-azure/70 bg-azure/10 px-[5cqw] py-[2cqw] text-[4.6cqw] font-semibold sm:px-[2.4cqw] sm:py-[0.9cqw] sm:text-[2.1cqw]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <ul className="mt-[14cqw] flex flex-col gap-[3cqw] sm:mt-[5.5cqw] sm:flex-row sm:gap-[2cqw]">
          {links.map(({ icon: Icon, text, href }) => (
            <li key={text}>
              <a
                href={href}
                draggable={false}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex min-h-11 items-center justify-center gap-[2.5cqw] rounded-xl bg-azure px-[8cqw] text-[4.4cqw] font-bold text-night transition-colors hover:bg-white sm:gap-[1cqw] sm:px-[2.4cqw] sm:py-[1.1cqw] sm:text-[2cqw]"
              >
                <Icon className="size-[1.3em] shrink-0" />
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
