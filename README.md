# Victor's Birthday Website 💙

React + Vite + Tailwind CSS v4 + Framer Motion.

## Run it
```bash
npm install
npm run dev        # opens at http://localhost:5173
```
Build for hosting: `npm run build` (upload the `dist/` folder to Netlify / Vercel / GitHub Pages).

## Change things (all in `src/config.js`)
- `passcode` – the 4-digit code (default `0000`)
- `hint`, `name`, `sender`
- all the wishes, the letter text, the scroll text, the "No" popups
- `autoOpenGift: true` makes the gift box open by itself
- `letterSeconds` – how long the letter stays before it burns

## Photos
Drop pictures into `public/photos/` as `1.jpg`, `2.jpg`, `3.jpg`.

## The journey
Lock → Gift box ("This is for you, my love") → Birthday page → (No = heartbroken popup / Yes) →
Letter in envelope → burns after 3s → Old scroll with the wish → "Back to the start".

Note: the passcode lives in the page's JavaScript, so it is a fun lock, not real security.
Fonts load from Google Fonts, so the first load needs internet.
