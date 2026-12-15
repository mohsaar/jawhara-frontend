# Project memory

## Product intent & audience

- Arabic RTL e-commerce storefront **الجوهرة (`Jawhara`)**. Catalog uses **numeric EGP prices (`ج.م`)** formatted client-side as Arabic numerals, though user earlier referenced Saudi market / ر.س.
- Categories: إكسسوارات ومجوهرات (أساور، خواتم، حلقان، إكسسوارات شعر)، طرح وشالات، عناية وعطور، سليبر ومنتجات منزلية. User has also used a looser grouping (أزياء وطرح ومنتجات أطفال) — exact final category set needs confirmation.
- Eventually wired to an existing Laravel backend (REST + Sanctum preferred); cart/wishlist/orders currently local browser storage with mock data.
- Home page visual style and calm palette are the **single reference** for the whole site; all inner pages and shared layout components (navbar, footer) must match it.

## Brand personality & voice

- Calm luxury: warm, modern, refined — explicitly not loud/neon/yellow. Arabic-first copy, English brand name "Jawhara".

## Visual design & UX direction

- Palette (strict, no yellow/amber/lime anywhere): ivory `#FAF8F5` bg, white `#FFFFFF` cards + `#F5F1EB` secondary surfaces, `#EAE4DC` borders, deep charcoal text/accents (`#1C1917`–`#1F1D1C`), muted rose-gold/champagne accent (`#B8866B` / `#A67358`, replacing earlier yellower bronze `#B48A4A`/`#9A7238` across gradients, rings, shadows). Order status badges calm neutral; only success green allowed (delivered).
- User is highly sensitive to stray yellows: audits must cover **CSS variables, tailwind config tokens, inline styles, SVG fills, and compiled CSS** — not just `yellow-*`/`amber-*` class names. Light-gold "ذهبي" product swatch in shop filters is product data, not UI color — keep it.
- Hero: two-layer dark gradient scrim behind text. Footer on dark charcoal: links 75% white, copyright 65%.
- RTL (`lang="ar" dir="rtl"`); next/font: Cairo headings, Tajawal body.
- Motion budget (user-mandated): 150–250ms, `transform`/`opacity` only. Instant scroll-to-top on nav; smooth scroll only for in-page anchors. All nav/cards use Next.js `<Link>` for prefetch.
- Shop filter sidebar pattern: ~288px, larger touch targets, ivory unselected on white, color-swatch captions with selected names, visible price range (٣٠٠–٤٠٠٠), clear-filters button with active count. Reuse for future filter UIs.
- Phone numbers in RTL render forced LTR; recipient/key details bold charcoal.

## Decisions, constraints & rationale

- Stack: Next.js 13.5 app router, React 18, TypeScript, Tailwind + shadcn/ui, lucide-react, Framer Motion, embla, react-hook-form + zod, sonner, vaul, next-themes. Deployed to Netlify. Supabase unused (removable candidate).
- Mock catalog in `lib/mock-data.ts`: 12 products, numeric prices, stock variants, Arabic reviews; external image URLs.
- Routes (~10): home, product details, shop, cart, checkout, wishlist, login/register, orders — orders/cart/wishlist are client components on local storage.
- `formatPrice` renders Arabic numerals + ج.م client-side (numeric prices kept for Laravel API).
- Yellow audits (class-level and token/variable-level) are clean; a user-reported neon yellow on `/orders` was traced to **stale browser cache / source outside the codebase** (compiled CSS had zero yellow hexes). Build cache was deleted and rebuilt clean. If user reports it again, request a fresh screenshot after hard refresh.
- Footer category links now point to the four real filtered shop views (previously stale placeholder categories like عبايات/فساتين سهرة); stale slugs swept out app-wide.
- `npm run build` passes with zero errors.

## Open questions & assumptions

- Cart/wishlist/orders persistence device-local until Laravel endpoints replace storage.
- Sanctum cookie vs token auth undecided; cart/checkout/auth form fields undefined.
- Currency discrepancy (EGP mock data vs earlier Saudi-market note) needs confirmation; exact final category list also needs user confirmation.
- Supabase dependency may be removable.
- The `/orders` neon-yellow report: awaiting user confirmation after hard refresh; may be cache or browser-extension related, not project CSS.
- Latest fixes (rose-gold accent shift, footer links) not yet visually confirmed by user in a running preview.