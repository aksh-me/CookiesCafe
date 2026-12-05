# Cookies Shop Cafe — Website Concept

> **Unofficial concept demo.** Self-directed work to show an approach, not commissioned by or affiliated with any business.

A website for a neighbourhood dessert café in St. John's, Newfoundland: browse the menu, build a pickup order, ask for a catering quote, and join a loyalty club. The design direction is "The Editorial Bakery": magazine-style layouts and serif type with a warm, lightly playful voice.

**Live demo:** https://cookies-shop-cafe.vercel.app

## Pages

| Route | What it does |
|---|---|
| `/` | Home: hero, signature bakes, story teaser, hours with a live "Open now" badge |
| `/menu` | Interactive menu with categories and dietary filters (vegan, gluten-free, nut-free) |
| `/order` | Pickup order: cart saved in the browser, pay at pickup |
| `/catering` | Catering & events info with a quote request form |
| `/story` | The café's story |
| `/visit` | Location, hours, map and contact |
| `/club` | "The Crumbs Club" loyalty + newsletter signup |

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Lenis** smooth scrolling, with reduced-motion fallbacks
- Deployed on **Vercel**

## How it works

- **Content as data:** the menu, opening hours and café details live in `src/lib/` (`menu.ts`, `hours.ts`, `site.ts`). Pages read from these files, so changing a price or the hours is a one-line edit.
- **Cart:** `src/components/cart/CartContext.tsx` shares the cart across pages with React Context and saves it to `localStorage`, so it survives a page refresh.
- **Forms:** the order, catering and newsletter forms validate input in the browser. As a demo they don't send data anywhere yet; a real launch would connect them to an email or ordering service.
- **Motion:** reusable animation components in `src/components/motion/` (reveal on scroll, parallax, marquee).

The full design and build strategy (brand, audience, page architecture, wireframes) is in [`DESIGN.md`](DESIGN.md).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Built with AI assistance

Built with Claude as a coding assistant. I set the brand direction, page structure and conversion goals, and reviewed and adjusted the output.
