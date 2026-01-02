# Product Dashboard (React + Redux Toolkit)

Modern product catalog dashboard with search, filters, sorting, detail view, and favorites, backed by the Fake Store API.

## Stack
- React 19 + Vite + TypeScript
- Redux Toolkit (slices, thunks, selectors) + React Router
- Styling: custom CSS with responsive layout and focus states
- Testing: Vitest + Testing Library + jest-dom

## Getting started
```bash
npm install
npm run dev          # start app at http://localhost:5173
npm run test:run     # run unit + integration tests in watchless mode
npm run build        # type-check and build for production
```

## Features
- Product listing with debounced search by title/description, category filter, and price sort
- Product detail page with rating/price info and add/remove favorite
- Favorites page with clear-all and per-item toggle stored in Redux
- Reusable UI pieces: layout, search/filter bar, product cards/grid with favorite toggle, info states
- Accessible focus styles, responsive grid, semantic landmarks

## Key files
- `src/store/index.ts`, `src/store/hooks.ts` — store setup and typed hooks
- `src/features/products/productsSlice.ts` — product state, filters, thunks/selectors
- `src/features/favorites/favoritesSlice.ts` — favorites state and toggles
- `src/pages/*` — Products, Product Detail, Favorites pages
- `src/components/*` — Layout, SearchFilterBar, ProductGrid/Card, InfoState, hooks
- `src/services/productsApi.ts` — Fake Store API calls
- `src/App.test.tsx`, `src/features/**/*.test.ts` — integration + slice unit tests

## Environment
- API base: `https://fakestoreapi.com` (no auth required)
- Tests use `jsdom` and mock `fetch`; network calls are only in runtime.

## Notes
- Tailwind is not used; styling is pure CSS in `src/index.css` and `src/App.css`.
- To reset favorites, use the "Remove all favorites" action on the Favorites page.
- Build output: `dist/` (via `npm run build`). Use `npm run preview` to serve locally.
