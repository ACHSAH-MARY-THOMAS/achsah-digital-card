# Achsah's digital card

A two-sided digital business card. Click or swipe to flip it.

Built with React, TypeScript, Vite, Tailwind CSS and qrcode.react.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and production build
```

Details shown on the card live in `src/config/profile.ts`.

## Public address

The front QR code, Share card, Copy link and Download QR use `VITE_PUBLIC_CARD_URL`.
Without it, a Vercel build uses the project's production domain, and any other public host
uses the address the page is open at. Local addresses are never used: when running locally
without the variable, the card shows a placeholder where the QR code goes.

The variable is read at build time, so redeploy after changing it.
