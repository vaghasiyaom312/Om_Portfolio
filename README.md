# Om Vaghasiya: portfolio

Portfolio of Om Vaghasiya, International Business Management student at Hochschule Furtwangen, with a focus on operations and supply chain. In English and German.

**Live:** https://omvaghasiya.vercel.app

![Start page of the portfolio](docs/portfolio.jpg)

## What is inside

- **Two languages:** every page exists in English and German. The first visit picks one from the visitor's country or browser, and a switch changes it.
- **Motion:** the name and headings widen on load and scroll, and a stock animation shows "first in, first out". Visitors who prefer reduced motion get a still version.
- **Live project:** the [StockSense](https://github.com/vaghasiyaom312/StockSense) dashboard runs inside the site.
- **Privacy:** no analytics, no advertising and no contact form.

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
