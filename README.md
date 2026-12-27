# Portfolio

The personal site of Nemanja Maslaković: projects, experience and contact on one page.

Built with Next.js 16, React 19 and TypeScript. The styles are plain CSS, with no other dependencies.

## Run it

You need Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` and `npm start` | Production build, then serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Change it

| What | Where |
|---|---|
| Every text and link on the page | `content.ts` |
| Screenshots | `images/`, connected to the projects in `content.ts` |
| The CV behind the "CV" link | `public/Nemanja_Maslakovic_CV.pdf` |
| Colors, font sizes, spacing | `app/globals.css`, and the `.module.css` file next to each component |
| The market in the hero | `lib/market.ts` moves the price, `components/Market.tsx` draws it |
| The project carousel | `lib/ring.ts` turns it, `lib/line.ts` is the price line under it, `components/Carousel.tsx` draws both |
| The picture shown when the link is shared | `app/opengraph-image.png` (1200 × 630) |

## Put it online

The site runs on any host that supports Next.js. On Vercel, import the repository and deploy; there is nothing to configure.

On any other host, set `NEXT_PUBLIC_SITE_URL` to the public address before the build. The canonical link, the sitemap and the social card use it.
