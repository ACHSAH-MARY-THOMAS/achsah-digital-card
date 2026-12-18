import character from '../assets/character.png'
import scanIt from '../assets/scan-it.png'
import { profile } from '../config/profile'
import { QrTile } from './QrTile'

export function CardFront({ cardUrl }: { cardUrl: string | null }) {
  return (
    <div className="flex h-full flex-col p-5">
      <h1 className="text-[1.7rem] leading-tight font-extrabold tracking-tight">
        {profile.fullName}
      </h1>
      <p className="mt-1 font-medium text-sky">{profile.title}</p>

      {/*
        The character leans on the QR panel's top edge. Positions are percentages
        of the panel, so the finger and arrow meet the QR code at any size.
      */}
      <div className="relative mt-auto rounded-2xl bg-panel pt-[5%] pb-3">
        <img
          src={character}
          alt="Illustration of Achsah pointing at the QR code"
          width={380}
          height={530}
          draggable={false}
          // The desk line is 337px down the 530px image.
          className="pointer-events-none absolute top-0 left-0 h-auto w-[54%] -translate-y-[63.4%]"
        />
        <img
          src={scanIt}
          alt="Scan it!"
          width={320}
          height={234}
          draggable={false}
          // The clip hides a stray mark along the image's bottom edge.
          className="pointer-events-none absolute top-0 left-[57%] h-auto w-[36%] -translate-y-[88%] [clip-path:inset(0_0_2.5%_0)]"
        />
        <div className="mx-auto w-[52%]">
          {cardUrl ? (
            <QrTile url={cardUrl} label="QR code that opens this digital card" />
          ) : (
            <div className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-sky/60 p-3 text-center text-sm">
              QR code appears once the card is online
            </div>
          )}
        </div>
        <p className="mt-2 text-center text-sm text-white/80">Opens this digital card</p>
      </div>
    </div>
  )
}
