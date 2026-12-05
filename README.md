# NexCart | Premium E-Commerce Storefront

A modern, responsive e-commerce storefront built with React and Tailwind CSS, featuring a midnight-navy and antique-gold identity, smooth scroll animations, an interactive 3D hero, product filtering, wishlist, cart and a demo checkout.

<img width="1915" height="897" alt="image" src="./src/assets/NexCart.png" />


🌐 **Live Demo:** [https://nex-cart-3jr.vercel.app/]

💻 **GitHub Repository:** [https://github.com/Jayeshrakhonde07/NexCart.git]

## 📌 About the Project

NexCart is a frontend-only shopping experience. It loads a real product catalogue from the public DummyJSON API and lets visitors browse, filter, save favourites, manage a cart and place a demo order. It is built from reusable React components and a modular folder structure that is easy to maintain and extend.

## ✨ Features

- **Responsive Design:** Works across desktop, tablet and mobile devices.
- **Premium Home Page:** Hero, shop-by-category tiles, Trending, Best sellers, New arrivals and Recently viewed rows.
- **Interactive 3D Hero:** A shopping-bag model (Three.js + React Three Fiber) that follows the mouse smoothly.
- **Scroll Animations:** Parallax hero, scroll reveals, a scroll progress bar and a word-by-word "Our promise" section.
- **Product Listing:** Search, category, brand, price and minimum-rating filters, sorting and pagination.
- **Mobile Filter Drawer:** Touch-friendly filtering on small screens.
- **Product Details:** Images, discounts, ratings, quantity selector and add to cart.
- **Cart and Checkout:** Quantity updates, totals and a demo checkout with order confirmation.
- **Wishlist:** Save products with one tap.
- **Recently Viewed:** Remembers the products you opened.
- **Orders and Tracking:** Order history with simulated delivery tracking.
- **Authentication:** Sign in and sign up with Clerk; protected actions and Orders page.
- **Delivery Location:** Detects your location using browser geolocation and OpenStreetMap.
- **Toast Notifications:** Feedback for actions such as newsletter sign-up.
- **Loading and Empty States:** Skeleton loaders, error and empty messages.
- **Accessibility Considerations:** Respects reduced-motion preferences and uses labelled controls.

## 🛠️ Tech Stack

### Frontend
- React 19
- JavaScript (ES6+)
- Tailwind CSS v4
- React Router 7
- HTML5 and CSS3

### Animation and 3D
- Framer Motion
- Three.js
- React Three Fiber
- React Three Drei

### Libraries and Tools
- Clerk (authentication)
- Axios
- Lucide React and React Icons
- React Toastify
- DummyJSON (product API)
- Vite
- Oxlint
- Git and GitHub

## 🗄️ No Backend

There is no server or database. The following data is stored in the browser's `localStorage` on the current device only:

| Data | Storage key |
| --- | --- |
| Cart | `nexcart-cart` |
| Wishlist | `nexcart-wishlist` |
| Recently viewed | `nexcart-recently-viewed` |
| Demo orders | `nexcart-orders` |

Checkout is a **demo**: no payment is taken and nothing is sent to any server. Order tracking is simulated from the order date. Carts saved under the older `nextcart-cart` key are migrated automatically.

## 📂 Project Structure

```text
nexcart/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/        # Reveal, PageTransition, ScrollProgress, ProductSkeleton
│   │   ├── home/          # Hero, HeroScene (3D), Categories, ProductRail, Statement, Newsletter
│   │   └── ...            # Navbar, Footer, ProductCard, FilterSection, MobileFilter, Pagination
│   ├── context/           # DataContext, ShopContext, CartContext
│   ├── hooks/             # useRequireAuth, useReducedMotion
│   ├── pages/             # Home, Product, SingleProduct, Cart, Checkout, Wishlist, Orders, About, Contact
│   ├── utils/             # format, storage
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js 20.19 or newer
- npm (included with Node.js)
- Git
- A free [Clerk](https://clerk.com) application (for the publishable key)

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
```

### 2. Navigate to the Project Directory

```bash
cd <your-repo>
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root (you can copy `.env.example`):

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

Find the key in the Clerk dashboard under **API Keys**. The app will not start without it.

> **Important:** Only use the Clerk *publishable* key in the frontend. Never commit secret keys or your `.env` file to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL shown in your terminal, usually `http://localhost:5173`.

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint to check code issues |

## 🎨 Customising the Design

All colours live in `src/index.css` under `@theme`. `ink` is the dark navy and `gold` / `ember` are the accents. The older `blue`, `indigo`, `purple`, `violet` and `slate` utility names are remapped there, so changing those values re-themes the whole app. Hero 3D settings (follow speed, colours) are in `src/components/home/HeroScene.jsx`.

## 🌐 Deployment

The project can be deployed to any static host, such as Vercel, Netlify or Cloudflare Pages.

1. Push the project to a GitHub repository.
2. Import the repository into your host (for example Vercel).
3. Add `VITE_CLERK_PUBLISHABLE_KEY` in the project's environment variable settings.
4. Make sure all routes serve `index.html` (single-page-app fallback).
5. Add your production domain in the Clerk dashboard.
6. Deploy the application.

## ⚠️ Limitations

- Product data comes from DummyJSON, so there are no real stock levels, variants or reviews.
- Checkout, orders and tracking are demo features stored on the device.
- The 3D hero loads only on screens 1024px or wider and when reduced motion is not requested.
- Delivery location uses the public Nominatim service, which is rate limited.
- Not yet implemented: product comparison, delivery PIN code check, profile and address management.

## 🔧 Troubleshooting

- **"Missing VITE_CLERK_PUBLISHABLE_KEY":** create `.env` from `.env.example` and restart the dev server.
- **Products fail to load:** check your internet connection; the catalogue is fetched from `dummyjson.com`.
- **Stale cart or wishlist in development:** clear the `nexcart-*` keys in DevTools under Application, then Local Storage.

## 📬 Contact

**Jayesh Kishor Rakhonde**

- GitHub: [Jayeshrakhonde07](https://github.com/Jayeshrakhonde07)
- Portfolio: [jayeshrakhonde.vercel.app](https://jayeshrakhonde.vercel.app)

Feel free to connect for collaboration, project discussions and development opportunities.

## 🤝 Contributing

Suggestions and improvements are welcome. If you find a bug or have an idea to improve the project, feel free to open an issue or submit a pull request.

## 📄 License

This project is intended to showcase my development work. If you plan to reuse or redistribute the code, consider adding an explicit license that defines the permitted use.

⭐ If you like this project, consider giving the repository a star!

Built with ❤️ by Jayesh Rakhonde