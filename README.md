# ResellHub — Landing Page (React)

Reselling & dropshipping platform landing page, built from the Figma file
"Resell Hub" (Page 2, 1440px desktop).
Brand name is **ResellHub** everywhere (header, footer, copyright).

## Stack

- Vite 6 + React 18 + JavaScript, plain CSS only (no Tailwind)
- Font: Inter (Google Fonts)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Sections (in order)

1. Header + hero — sticky header (shrinks/blurs on scroll), hero with CSS/SVG phone artwork, floating profit + delivery cards
2. Marketplace statistics — animated counters
3. Reselling benefits carousel — arrows + pagination dots
4. Product marketplace — working category filter pills + favourite hearts
5. How it works — 4 steps, dashed connector line
6. Built for every reseller — photo banner + overlapping cards
7. Profit calculator — **working**: enter a selling price, profit + margin update live (profit = selling − wholesale; margin = profit ÷ selling × 100)
8. Why choose our platform
9. Supplier partnership
10. Smart platform features — **working tabs** switch the detail card
11. Payments & delivery
12. Mobile app promotion — CSS-built phone mockups
13. Dashboard preview — CSS-built laptop mockup with bar chart + donut
14. Testimonials — 2 demo testimonials (design says: "Demo testimonials — replace with genuine customer feedback before launch.")
15. FAQ — **working accordion** (first item open)
16. Footer

## Placeholder images (Unsplash — swap with real assets later)

All URLs verified HTTP 200 on 10 Dec 2026. They live in `src/data/content.js` (`IMAGES`).

| Use | URL |
| --- | --- |
| Earbuds product | https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80 |
| Handbag product | https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80 |
| Serum product | https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80 |
| Chopper product | https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80 |
| Office desk banner | https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80 |
| Woman with phone | https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80 |
| Warehouse man | https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80 |
| Laptop dashboard | https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80 |
| Ayesha Khan portrait | https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80 |
| Ahmed Raza portrait | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80 |

All illustrations (hero phone artwork, benefit illustrations, calculator, payments,
FAQ chat bubbles, icons, logo) are inline SVG/CSS — no asset files needed.

## Notes / things the design did not specify

- FAQ answers for questions 2–7 were not in the Figma file; they were written
  from the site's own copy (profit = selling price minus wholesale, platform
  handles packaging/delivery, COD available, wallet/bank withdrawals, supplier
  registration, mobile app).
- The design is desktop 1440px only — responsive behaviour (hamburger menu,
  stacked sections, single-column cards) was added for 1024 / 768 / 480px.
- No links are defined in the design — nav, footer and CTA links use in-page
  anchors (`#marketplace`, `#how-it-works`, etc.).
- The footer has no email/phone/address in the design — none were invented.
- Currency: the design mixes "₨" and "Rs"; marketplace/calculator use "Rs"
  and hero/dashboard/app screens use "₨", exactly as designed.

## Deploy (Vercel)

Push this folder to GitHub, then import the repo in Vercel:
Framework preset **Vite**, Build Command `npm run build`, Output Directory `dist`.
