# Steve Krug — Author Website

A polished React author website for Steve Krug's *Don't Make Me Think, Revisited*,
built with Vite + React + framer-motion and plain CSS (no Tailwind, so the build
stays reliable).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # serve the production build
```

## Deploy to Vercel

```bash
npm i -g vercel   # once
vercel            # follow the prompts; framework preset: Vite
```

Or import the repo in the Vercel dashboard and deploy. No `vercel.json` is
needed; the defaults detect Vite correctly.

## What is inside

- `src/components/Navbar.jsx` — sticky nav with a red scroll-progress bar and
  shadow on scroll
- `src/components/Hero.jsx` — headline, stars, awards, stats, and a pure-CSS
  3D book cover with mouse tilt, float, and scroll parallax, plus a gold seal
- `src/components/Discover.jsx` — six principle cards from the book
- `src/components/About.jsx` — author bio with red-arch portrait and signature
- `src/components/Contents.jsx` — 13-chapter table of contents
- `src/components/Praise.jsx` — reader reviews
- `src/components/Buy.jsx` — eBook $14.99 / Paperback $24.99 / Hardcover $34.99
- `src/components/Footer.jsx` — newsletter signup and footer

All sections animate in on scroll with framer-motion (`whileInView`, staggered).

## Swap the author / book

- **Book cover:** edit the text and colours in `Hero.jsx` (`BookCover`) and the
  `--red` variable in `src/index.css`. The cover is pure CSS, no image file.
- **Portrait:** change `PORTRAIT_URL` in `src/components/About.jsx`. If the
  image fails to load, an "SK" monogram fallback is shown automatically.
- **Chapters / quotes / prices:** edit the arrays at the top of
  `Contents.jsx`, `Discover.jsx`, `Praise.jsx`, and `Buy.jsx`.
- **Fonts / colours:** `index.html` (Google Fonts) and `:root` in `src/index.css`.
