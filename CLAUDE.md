# CLAUDE.md — Magnum Innovations Project

This file is the law. Read it at the start of every session before touching any code.

---

## 1. PROJECT OVERVIEW

**Site:** magnuminnovations.co.in  
**Company:** Magnum Innovations, Kochi, Kerala — manufacturer of egg incubators, food dehydrators, and poultry equipment.  
**Type:** B2C e-commerce SPA (static product data, no backend currently).

### Tech Stack
| Concern | Library |
|---|---|
| Framework | React 18 |
| Bundler | Vite + TypeScript |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Async data | TanStack Query v5 |
| Cart state | React Context + useReducer |
| Payments | Razorpay Standard Checkout |
| Contact form | EmailJS |
| SEO | react-helmet-async |

### Key directories
```
src/
  pages/         # Route-level page components
  components/
    ui/          # Atomic design-system components
    layout/      # Navbar, Footer, Layout, MobileMenu
    product/     # Product-domain components
    cart/        # Cart-domain components
    checkout/    # Checkout-domain components
    home/        # Home-page section components
    contact/     # Contact-page components
    seo/         # SEO wrapper
  context/       # CartContext
  hooks/         # useProducts, useProduct, useCategories, useCart
  data/          # products.ts, categories.ts, testimonials.ts (static)
  types/         # index.ts — all shared TypeScript interfaces
  utils/         # formatPrice, razorpay, emailjs, validators, seo, slugify
```

---

## 2. DESIGN SYSTEM

### Spacing
Base unit: **4px**. Use Tailwind's default scale (which is 4px-based). Never use arbitrary pixel values on layout elements — use Tailwind spacing tokens only.

### Color Tokens
```
brand-*    — Orange brand palette (brand-600 = primary CTA color #de6608)
neutral-*  — Slate-based grays for text, backgrounds, borders
```
Never hardcode hex values. Always use Tailwind color tokens defined in `tailwind.config.js`.

### Typography
```
font-sans     → Inter (body text)
font-display  → Poppins (headings, hero text)
```

Fluid type scale — use `text-fluid-*` classes for responsive headings:
```
text-fluid-sm / text-fluid-base / text-fluid-lg
text-fluid-xl / text-fluid-2xl / text-fluid-3xl / text-fluid-4xl
```
These use `clamp()` and are defined in `tailwind.config.js`. Use them for all headings and hero text. Use standard Tailwind `text-sm/base/lg` for body and UI text.

### Breakpoints
```
sm: 640px  |  md: 768px  |  lg: 1024px  |  xl: 1280px
```
Mobile-first only — use `sm:`, `md:`, `lg:` prefixes to scale up. Never write desktop-first overrides.

### Tap targets
All interactive elements must be at minimum `min-h-[2.75rem] min-w-[2.75rem]` (44px). Apply the `.tap-target` utility class or inline Tailwind equivalent.

---

## 3. CODING CONVENTIONS

### TypeScript
- **Always strict mode.** `tsconfig.json` has `"strict": true` — never relax it.
- **No `any` types.** Use `unknown` and narrow it, or define a proper interface.
- **No type assertions (`as X`) unless narrowing from `unknown`.** Using `as` to paper over type errors is forbidden.
- Import types with `import type { ... }` — use verbatim module syntax.

### Conditional classes
**Always use `clsx()`** for conditional/computed className strings. Never use template literals for conditional classes.

```tsx
// ✅ correct
import clsx from 'clsx'
<div className={clsx('base-class', isActive && 'active-class', variant === 'lg' && 'large-class')} />

// ❌ forbidden
<div className={`base-class ${isActive ? 'active-class' : ''}`} />
```

Install: `npm install clsx` (add it if not present before using).

### Prices
- **All prices are stored as integers in paise** (₹1 = 100 paise).  
  Example: ₹8,499 is stored as `849900`.
- **Always display prices with `formatPrice()` from `src/utils/formatPrice.ts`.**  
  Never format currency inline.
- **Never derive totals from user input.** Cart totals always recalculate from `products.ts` source prices.

> ⚠️ Note: The initial scaffold stored prices in rupee integers (e.g. `8499` for ₹8,499). Migrate to paise when refactoring pricing — update `products.ts` and `formatPrice.ts` together in the same PR.

### Images
- **Every `<img>` must have `loading="lazy"`** unless it is the LCP image (hero/above-fold).
- Hero images and category showcase images that are above the fold should use `loading="eager"` or omit the attribute.
- Always provide meaningful `alt` text. Use `alt=""` only for purely decorative images.

### File extensions
- **Components:** `.tsx` only.
- **Non-JSX modules:** `.ts` only (hooks, utils, types, data).

---

## 4. COMPONENT RULES

### className prop
Every component must accept and forward a `className` prop (shadcn-style pattern):

```tsx
interface MyComponentProps {
  className?: string
  // ...other props
}

export function MyComponent({ className, ...props }: MyComponentProps) {
  return <div className={clsx('base-styles', className)} {...props} />
}
```

### No inline styles
`style={{ ... }}` is forbidden. Use Tailwind classes. The only exception is truly dynamic values that cannot be expressed in Tailwind (e.g. a calculated `transform: translateX(${n}px)`) — these require a comment explaining why.

### Mobile-first responsive
Write the mobile layout first, then add `sm:`, `md:`, `lg:` overrides. Never assume desktop as the base.

### Link vs Button
- Use `<Button>` for actions (add to cart, submit, close drawer).
- Use `<LinkButton>` from `src/components/ui/LinkButton.tsx` for navigation that looks like a button.
- Never put a `<Link>` inside a `<button>` or vice versa.

---

## 5. CART RULES

### localStorage persistence
- **Development (`import.meta.env.DEV === true`):** Do **not** persist cart to localStorage. Keep it in-memory so tests and dev sessions start clean.
- **Production:** Persist `items` to localStorage key `magnum_cart`. Rehydrate on mount via the `HYDRATE` action.

```ts
// CartContext.tsx — persistence guard
useEffect(() => {
  if (!import.meta.env.DEV) {
    localStorage.setItem('magnum_cart', JSON.stringify(state.items))
  }
}, [state.items])
```

> ⚠️ The initial scaffold always persists (no DEV guard). Apply this rule on the next CartContext edit.

### Price integrity
Cart item prices are snapshotted at the moment of `ADD_ITEM` from `product.price` in `products.ts`. The snapshot is intentional — it protects the cart total from mid-session data changes. **Never recalculate item price from user input or from URL params.**

### Cart total
`subtotal` = `items.reduce((sum, i) => sum + i.price * i.quantity, 0)`  
`total` = `subtotal + shippingCost`  
Both are derived in `useCart()`. Never compute them in a component.

---

## 6. PAYMENT RULES

### Razorpay keys
- **Never `console.log` Razorpay keys** or any value from `import.meta.env.VITE_RAZORPAY_KEY_ID`.
- Keys must only flow through `src/utils/razorpay.ts`. No other file should read the env var directly.

### Payment verification
The current implementation is **client-only Standard Checkout** — there is no backend to verify the Razorpay payment signature. This is a known limitation.

**Every function that handles payment success must include this comment:**
```ts
// TODO(backend): Verify razorpay_payment_id + razorpay_order_id + razorpay_signature
// server-side via HMAC-SHA256 before treating this order as paid.
```

When a backend is added, the flow must be:
1. Backend creates Razorpay order → returns `order_id`
2. Frontend passes `order_id` to checkout
3. On payment success, frontend sends `{ razorpay_payment_id, razorpay_order_id, razorpay_signature }` to backend
4. Backend verifies signature before fulfilling the order

---

## 7. FILE NAMING

| Type | Convention | Example |
|---|---|---|
| Page components | `PascalCase.tsx` in `src/pages/` | `ProductDetail.tsx` |
| Layout/feature components | `PascalCase.tsx` in `src/components/<domain>/` | `CartDrawer.tsx` |
| Hooks | `useCamelCase.ts` in `src/hooks/` | `useProducts.ts` |
| Utilities | `camelCase.ts` in `src/utils/` | `formatPrice.ts` |
| Type definitions | `index.ts` in `src/types/` | `index.ts` |
| Static data | `camelCase.ts` in `src/data/` | `products.ts` |
| Config files | root-level, framework convention | `vite.config.ts` |

### Route ↔ file mapping
| Route | File |
|---|---|
| `/` | `src/pages/Home.tsx` |
| `/products` | `src/pages/Products.tsx` |
| `/products/:slug` | `src/pages/ProductDetail.tsx` |
| `/cart` | `src/pages/Cart.tsx` |
| `/checkout` | `src/pages/Checkout.tsx` |
| `/order-confirmation` | `src/pages/OrderConfirmation.tsx` |
| `/about` | `src/pages/About.tsx` |
| `/contact` | `src/pages/Contact.tsx` |

---

## 8. SEO RULES

Every page component must render `<SEO ... />` from `src/components/seo/SEO.tsx` as its first child:

```tsx
export default function MyPage() {
  return (
    <>
      <SEO
        title="Page Title"
        description="Page description under 160 characters."
        canonicalPath="/my-page"
      />
      {/* page content */}
    </>
  )
}
```

Transactional pages (Cart, Checkout, OrderConfirmation) must pass `noindex`:
```tsx
<SEO ... noindex />
```

ProductDetail must pass `type="product"` and `jsonLd` with Product schema.org markup.

---

## 9. ENVIRONMENT VARIABLES

All env vars are prefixed `VITE_` and live in `.env` (git-ignored). Copy `.env.example` to `.env` and fill in real values before running.

```
VITE_RAZORPAY_KEY_ID      — Razorpay publishable key (rzp_test_* for dev)
VITE_EMAILJS_SERVICE_ID   — EmailJS service ID
VITE_EMAILJS_TEMPLATE_ID  — EmailJS template ID
VITE_EMAILJS_PUBLIC_KEY   — EmailJS public key
VITE_SITE_URL             — Canonical domain (https://magnuminnovations.co.in)
```

**Never commit `.env` to git.** The `.gitignore` must always exclude it.
