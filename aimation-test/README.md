# Payfold

One scroll-led story about money and memory, featuring Payfold and its built-in AI companion, Memora.

## Run locally

```sh
npm install
npm run dev
```

Create a production bundle with `npm run build`.

## Story

- `/` — the combined Payfold site
- Money tools, payment cards, and the transition into Memora
- Memora chat, saved notes, voice capture, testimonials, and app download; companion interactions float around the phone

## Where to swap images / colors / fonts

The phone and app artwork is built from HTML and CSS; no raster images are required. Shared colors are in `src/styles/tokens.css`, with page layout and screen styling in `src/styles/global.css`. Replace the font stack in `tokens.css` and `global.css` if you add a local font. The fixed phone measures the `PhoneAnchor` slots in the story sections; phone screen markup and positioning live in `src/pages/PhoneStage.tsx`.
