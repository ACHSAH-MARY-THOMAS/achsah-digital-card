# Achsah's digital card

A two-sided digital business card, opened from one permanent QR code.

1. Someone scans the card's QR code (shared in a message, on LinkedIn or in print).
2. The front shows the name, title and illustration. Tap or swipe to flip.
3. The back shows contact details and a QR code for the portfolio.

Use **Download card QR** on the live site to get the permanent QR code as a PNG.

Built with React, TypeScript, Vite, Tailwind CSS and qrcode.react.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and production build
```

Details shown on the card live in `src/config/profile.ts`.

## Public address

Share card, Copy link and Download card QR use `VITE_PUBLIC_CARD_URL`.
Without it, a Vercel build uses the project's production domain, and any other public host
uses the address the page is open at. Local addresses are never used: when running locally
without the variable, those buttons say the card isn't online yet.

The variable is read at build time, so redeploy after changing it. Changing the address
breaks QR codes already shared or printed.
