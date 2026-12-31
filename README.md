# Om Vaghasiya: portfolio

Portfolio of Om Vaghasiya, International Business Management student at Hochschule Furtwangen, with a focus on operations and supply chain. In English and German.

**Live:** https://omvaghasiya.vercel.app

Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion and Lenis.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit it

| What | Where |
| --- | --- |
| Experience, skills, projects, FAQ | `src/data/portfolio.ts` |
| Headings, buttons, about text | `src/i18n/ui.ts` |
| Photo | `public/om-vaghasiya.jpg` |
| Colours and type sizes | `tailwind.config.ts` |

Texts are written in both languages. `npm run sync-demo` copies the StockSense dashboard into `public/stocksense` when both repositories sit next to each other.

## Deploy on Vercel

1. In Vercel, choose **Add New > Project** and import this repository.
2. Keep the detected Next.js settings and select **Deploy**.

No environment variables are required. Set `NEXT_PUBLIC_SITE_URL` only when you add your own domain.
