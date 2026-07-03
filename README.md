# nua — Mini E-Commerce App

A mini e-commerce web application built with React, TypeScript, and Vite. Product data comes from the [Fake Store API](https://fakestoreapi.com). Includes cart persistence, variant selection, and responsive layouts.

## Live Demo

**Repository:** https://github.com/codesmithy0/nua-frontend-assignment

**Live site:** _Add your Vercel/Netlify URL here after deploying._

## Setup

**Requirements:** Node.js 18+

```bash
git clone https://github.com/codesmithy0/nua-frontend-assignment.git
cd nua-frontend-assignment
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests |
| `npm run lint` | Lint with oxlint |

## Features

- **Product Listing** (`/`) — Responsive grid with image, name, price, and Quick Add to Cart
- **Product Detail** (`/product/:id`) — Image gallery with thumbnails, color/size variants, quantity picker, and Add to Cart with loading state
- **Cart Drawer** — Slides in from the right; edit quantities, remove items, view subtotal/grand total
- **Persistence** — Cart state saved to `localStorage` and restored on page load
- **Deep Linking** — Selected color and size reflected in URL query params (`?color=Black&size=M`)
- **Responsive** — Desktop two-column layout; mobile single-column with horizontal thumbnail scroll

## Project Structure

```
src/
├── components/     # Reusable UI (Navbar, ProductCard, CartDrawer, etc.)
├── hooks/          # Shared logic (useCart, useProducts, useProductDetail)
├── stores/         # Global state (CartContext)
├── router/         # React Router configuration
├── data/           # API layer, constants, product enhancements
├── styles/         # Global SCSS, variables, mixins
├── pages/          # Route-level page components
└── types/          # TypeScript interfaces
tests/              # Unit tests
docs/               # Lighthouse performance screenshots
```

## Design Decisions

See [DECISIONS.md](./DECISIONS.md) for architectural choices and trade-offs.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- React Router 7
- SCSS Modules (no Tailwind, no CSS-in-JS)
- Context API for global cart state
- Vitest + Testing Library for unit tests

## Deployment

Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com):

- **Build command:** `npm run build`
- **Output directory:** `dist`

`vercel.json` is included for client-side routing support.

## Known Trade-offs

- The Fake Store API does not provide variants, brands, or sale prices — these are deterministically generated client-side in `src/data/productEnhancements.ts`.
- Gallery thumbnail images use Picsum placeholders alongside the API image.
- Prices are converted from USD to INR (₹83 per $1) for display.
- Checkout button is a UI placeholder (no payment integration).
