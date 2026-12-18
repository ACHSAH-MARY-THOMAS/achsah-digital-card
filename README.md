# Achsah's digital card

A two-sided digital business card, opened from one permanent QR code.

1. `/` shows only the QR code. Phones scan it. On a laptop, click it and its link appears on it.
2. `/card` is the business card. Click or swipe to flip it.
3. The QR code on the card opens the portfolio.

`achsah-digital-card-qr.png` is the permanent QR code as an image, for sharing and printing.

Built with React, TypeScript, Vite, Tailwind CSS and qrcode.react.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and production build
```

Details shown on the card, and the site address the QR code uses, live in
`src/config/profile.ts`. `VITE_PUBLIC_CARD_URL` overrides the address at build time.
Changing the address breaks QR codes already shared or printed.
