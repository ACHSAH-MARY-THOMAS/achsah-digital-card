import { profile } from '../config/profile'
import { CardBackdrop } from './CardBackdrop'
import { CardName } from './CardName'

export function CardBack() {
  return (
    <>
      <CardBackdrop />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <CardName as="h2" className="text-[8.8cqw] sm:text-[6.4cqw]" />
        <p className="mt-[3.5cqw] text-[5cqw] font-medium sm:mt-[2cqw] sm:text-[3.1cqw]">{profile.title}</p>
        <p className="mt-[7cqw] max-w-[72cqw] text-[max(3.1cqw,0.6875rem)] text-balance text-white/75 italic sm:mt-[4cqw] sm:max-w-none sm:text-[max(1.5cqw,0.6875rem)]">
          “{profile.quote}”
        </p>
      </div>
    </>
  )
}
