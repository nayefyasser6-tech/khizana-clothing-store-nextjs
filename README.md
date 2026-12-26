# Khizana — Olive & Beige Fashion Store

A complete multi-page fashion store front-end built with Next.js 14, TypeScript and the App Router — no backend required. English is the default language (LTR) with a full Arabic (RTL) toggle in the header; the choice, bag and wishlist persist in `localStorage`.

## Pages

- `/` Home — seasonal hero, collection tiles, featured pieces, brand story, reviews, newsletter
- `/shop`, `/women`, `/men`, `/accessories`, `/sale` — catalogue with sidebar filters (category, size, colour, price), live search and sorting
- `/product/[id]` — product page with gallery, colour/size selection (size required), care tabs and related pieces
- `/cart` — bag with free-shipping progress bar, tax and totals
- `/checkout` — three-step checkout (delivery, demo payment, review) ending in an order number and invoice
- `/wishlist`, `/size-guide`, `/about`, `/contact`, `/faq` (with order tracking), `/shipping`, `/returns`, `/privacy`, `/terms`

## Highlights

- 15 products with local images in `public/images` (product-only photography, no people)
- Olive & beige identity across the whole site; fully responsive down to phone widths
- Shared state (language, bag, wishlist) via React Context + `localStorage`
- Every link is internal and working; no heavy libraries

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build & deploy

```bash
npm run build
npm run start
```

To deploy on Vercel: push the project to GitHub and import it — Vercel detects Next.js automatically, no environment variables needed.

## Structure

- `app/` — one folder per page (App Router)
- `components/` — header/footer/product card, shop catalogue, info pages
- `lib/data.ts` — bilingual product catalogue
- `lib/store.tsx` — language dictionary + shared store (Context)
- `app/globals.css` — olive & beige design system and responsive layout
- `public/images/` — local product and collection photography

Crafted with passion by Al-Mu'tasim | Mister Code
