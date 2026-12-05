# NexCart

A frontend-only e-commerce storefront built with React, Vite and Tailwind CSS.

## Stack

React 19, Vite, Tailwind CSS v4, React Router 7, Clerk (auth), Framer Motion,
Three.js via React Three Fiber (one lazy-loaded hero element), axios,
lucide-react, react-toastify. Products come from the public
[dummyjson](https://dummyjson.com) API.

## No backend

There is no server or database. These features are stored in the browser
(`localStorage`) on the current device only:

- cart, wishlist, recently viewed products
- demo orders and the simulated order tracking
- checkout is a **demo**: no payment is taken and no order is sent anywhere

## Getting started

Prerequisites: Node.js 20+ and a free [Clerk](https://clerk.com) application.

```bash
npm install
cp .env.example .env        # then set VITE_CLERK_PUBLISHABLE_KEY
npm run dev                 # http://localhost:5173
```

Other commands: `npm run build`, `npm run preview`, `npm run lint`.

## Structure

```text
src/
  assets/            images, loaders
  components/
    common/          Reveal, PageTransition, ProductSkeleton
    home/            Hero, HeroScene (3D), Categories, ProductRail, Newsletter
    (shared)         Navbar, Footer, ProductCard, filters, pagination
  context/           DataContext (products + cart), ShopContext (wishlist, recent)
  hooks/             useRequireAuth, useReducedMotion
  pages/             Home, Product, SingleProduct, Cart, Checkout, Wishlist, Orders, About, Contact
  utils/             format, storage
```

## Notes

- 3D is mounted only on screens >= 1024px and when reduced motion is not
  requested; otherwise a static shape is shown.
- Cart data saved under the old `nextcart-cart` key is migrated automatically.
