# ithal — Contemporary Luxury Handbags

**ithal** is a responsive, static e-commerce web application crafted for a quiet-luxury contemporary handbag house. Built with React, TypeScript, Vite, and Tailwind CSS, it persists shopping bag and wishlist state in `localStorage` and runs completely client-side.

## Key Features

- **Quiet Luxury Visual System:** Warm Alabaster (`#FAF8F5`), Soft Ivory (`#F2EFE9`), Deep Espresso (`#1C1917`), Warm Taupe (`#78716C`), and Burnished Gold / Cognac (`#9A6B4C`), paired with *Cormorant Garamond* and *Plus Jakarta Sans*.
- **8-Handbag Curated Collection:** Features *The Aaloka Structured Tote*, *The Veyra Mini Crossbody*, *The Nila Pleated Clutch*, *The Kavya Saddle Bag*, *The Mira Woven Tote*, *The Tara Evening Minaudière*, *The Saira East-West Baguette*, and *The Devika Bucket Tote*.
- **Productive Discovery:** Minimal sticky header with live predictive search, category quick-links (*All Bags*, *Totes*, *Crossbody*, *Clutches*, *Evening*), material filters (*Full-Grain Leather*, *Suede*, *Woven Raffia*), color swatch filtering, and price sorting.
- **Interactive Product Cards & Detail Modal:** Smooth hover alternate-angle preview, dynamic color swatch tinting, wishlist heart toggle, quick add, multi-angle gallery, craftsmanship notes, capacity specs, and quantity stepper.
- **Slide-Out Shopping Bag & Express Checkout:** Live subtotal, complimentary shipping progress bar, promo code `ITHAL10` (10% off), and a multi-step checkout modal (*Shipping Details → Payment Summary → Order Confirmation*).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

The project uses relative asset paths (`base: './'`) and hash-based routing (`#/bag/...`, `#/category/...`) so it deploys directly via `.github/workflows/deploy.yml` on every push to `main`.

1. Go to your repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions** (not *Deploy from a branch*, which serves raw `/src/main.tsx` and fails to load).
3. Open the **Actions** tab and run **Deploy ithal to GitHub Pages** (or push a new commit to `main`).
4. Once it finishes, your live site will serve the built `./dist` bundle with compiled `./assets/*.js` files.
