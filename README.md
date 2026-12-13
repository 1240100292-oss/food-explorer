# Food Explorer - React Product Explorer App

A mini e-commerce app for food items. Users can see all items, search and filter them, open a detail page and add items to a cart. The cart is saved in localStorage.

Web Development - Assignment 2

## Features

- Product list page with loading and error states
- Search box with 500ms debounce (custom hook `useDebounce`) and category filter
- Product detail page with dynamic route `/product/:id`
- Cart with Context API + useReducer (add, remove, update quantity), item count in the navbar
- Cart is saved in localStorage, so it stays after a page refresh
- Only functional components and hooks, no UI library

## Setup steps

```bash
git clone <your-repo-link>
cd food-explorer
npm install
npm run dev
```

Open http://localhost:5173 in the browser. Node.js 18 or newer is needed.

## Folder structure

```
public/        products.json and images
src/
  components/  Navbar, ProductCard, CartItem
  context/     CartContext.jsx
  hooks/       useDebounce.js
  pages/       Home, ProductDetail, CartPage
  App.jsx
  main.jsx
  index.css
```

## Screenshots

| Home page | Loading | Error |
|---|---|---|
| ![Home](screenshots/03_home.png) | ![Loading](screenshots/01_loading.png) | ![Error](screenshots/02_error.png) |

| Search (debounced) | Category filter |
|---|---|
| ![Search](screenshots/04_search.png) | ![Filter](screenshots/05_filter.png) |

| Product detail | Cart |
|---|---|
| ![Detail](screenshots/06_detail.png) | ![Cart](screenshots/08_cart.png) |

| Cart after refresh (localStorage) |
|---|
| ![Reload](screenshots/09_after_reload.png) |

## Live demo

Add the Vercel / Netlify link here (optional).
