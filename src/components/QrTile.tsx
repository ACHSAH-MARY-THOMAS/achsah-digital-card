import { QRCodeSVG } from 'qrcode.react'

/** Dark on white with the standard four-module quiet zone, so cameras can read it. */
export function QrTile({ url, label }: { url: string; label: string }) {
  return (
    <QRCodeSVG
      value={url}
      level="M"
      marginSize={4}
      fgColor="#0b1030"
      bgColor="#ffffff"
      title={label}
      className="block h-auto w-full rounded-xl"
    />
  )
}
