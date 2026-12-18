import character from '../assets/character.png'
import { profile } from '../config/profile'

export function CardFront() {
  return (
    <div className="flex h-full flex-col p-5">
      <h1 className="text-[1.7rem] leading-tight font-extrabold tracking-tight">
        {profile.fullName}
      </h1>
      <p className="mt-1 font-medium text-sky">{profile.title}</p>

      {/* The character leans on this panel's top edge and points at its text. */}
      <div className="relative mt-auto flex h-36 items-center rounded-2xl bg-panel pr-4 pl-[34%]">
        <img
          src={character}
          alt="Illustration of Achsah"
          width={380}
          height={530}
          draggable={false}
          // The desk line is 337px down the 530px image.
          className="pointer-events-none absolute top-0 left-0 h-auto w-[82%] -translate-y-[63.4%]"
        />
        <p className="text-lg leading-snug font-bold text-balance">
          My contact details and portfolio are on the back
        </p>
      </div>
    </div>
  )
}
