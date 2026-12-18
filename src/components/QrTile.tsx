import { QRCodeSVG } from 'qrcode.react'

/**
 * QR code in a glowing blue frame. Dark on white with the standard four-module
 * quiet zone, so cameras can read it against the dark background.
 */
export function QrTile({ url, label }: { url: string; label: string }) {
  return (
    <div className="qr-frame">
      <QRCodeSVG
        value={url}
        level="M"
        marginSize={4}
        fgColor="#02040f"
        bgColor="#ffffff"
        title={label}
        className="block h-auto w-full rounded-[7%]"
      />
    </div>
  )
}
