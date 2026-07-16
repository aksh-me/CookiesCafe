# Cookies Shop Cafe — Website Design & Build Strategy

_Status: awaiting client approval before development begins._
_Date: 2026-07-15_

---

## Confirmed discovery answers

| Question | Answer |
|---|---|
| Existing website | None — greenfield build |
| Primary goal | All-in-one (visits + orders + catering + brand) — see conversion hierarchy below |
| Brand feel | Mix of **Premium editorial** × **Playful & sweet** |
| Audience | Families & locals + coffee/dessert enthusiasts |
| Launch features | Interactive menu, online ordering, catering/events booking, newsletter + loyalty |
| Content | Nothing exists — all copy, menu, and imagery direction created from scratch |
| Tech stack | Next.js + Tailwind |
| Animation | High — Awwwards-level, elegant and performant |
| Locations | Unknown → design for one flagship, architecture scales to multiple |

---

## PHASE 3 — STRATEGY

### Design philosophy: "The Editorial Bakery"
Premium editorial structure (luxury whitespace, magazine grids, cinematic imagery,
serif-led typography) carrying a warm, indulgent, quietly playful personality.
The seriousness lives in the *craft* (layout, type, motion); the playfulness lives
in the *voice and details* (microcopy, soft shapes, warm palette, tiny delights).
Never cute-first: charm is seasoning, not the dish.

**Why:** "Premium editorial" alone would feel cold for a cookies-and-coffee café
serving families. "Playful" alone reads cheap. The tension between the two —
Aesop's discipline with a bakery's warmth — is exactly what makes a brand feel
custom rather than templated.

### Brand positioning
"The neighborhood's craft dessert café." Not a coffee shop that sells cookies —
a maker of exceptional baked things and serious coffee, rooted in its neighborhood.
Enthusiasts get origin/process storytelling; families get warmth and welcome.

### Conversion hierarchy (resolves "all-in-one")
1. **Primary:** Order Online + Visit Us (revenue + foot traffic; persistent nav CTA)
2. **Secondary:** Catering & events inquiries (high value, low frequency; own funnel)
3. **Tertiary:** Newsletter/loyalty signup — "The Crumbs Club" (retention engine)

Every page has exactly one primary CTA. Nothing competes with it.

### Emotional goals
Arrival: "this place is special." Browsing the menu: appetite + craft appreciation.
Leaving: remembers the name, knows where it is, wants to go.

### UX goals
- Mobile-first: majority of café traffic is local mobile search
- Menu, hours, and location reachable in ≤ 1 tap from anywhere
- Ordering flow ≤ 3 steps from menu item to checkout handoff
- Zero mystery-meat navigation; motion never blocks task completion

### Content strategy
All copy written from scratch in the brand voice: warm, precise, lightly witty,
never exclamation-heavy. Menu invented as a believable premium dessert-café menu
(signature cookies, seasonal bakes, espresso program, kids' items). Photography
direction specified per section; launch uses art-directed placeholders (warm
gradients, textures, styled compositions) built to be swapped 1:1 for real photos.

### Performance strategy
Next.js App Router, static generation everywhere, `next/image`, font subsetting
with `next/font`. Motion via GSAP + ScrollTrigger + Lenis smooth scroll, gated
behind `prefers-reduced-motion` and capability checks. Budgets: LCP < 2.5s,
CLS ≈ 0, Lighthouse ≥ 90 on all four categories, mobile mid-tier device tested.

### SEO strategy
Local-first: LocalBusiness/CafeOrCoffeeShop JSON-LD (hours, geo, menu link),
per-page metadata + OG images, semantic headings, static HTML content (no
client-only text), menu as crawlable HTML not images/PDF. Blog deferred to post-launch.

### Accessibility strategy
WCAG 2.1 AA: 4.5:1 contrast on all text (checked against the warm palette),
full keyboard navigation, visible focus states, reduced-motion equivalents for
every animation, semantic landmarks, alt text discipline, 44px touch targets.

---

## PHASE 4 — SITE ARCHITECTURE

| Page | Route | Purpose | Primary CTA |
|---|---|---|---|
| Home | `/` | Brand impression + route to menu/order/visit | Order Online / See Menu |
| Menu | `/menu` | Interactive browsable menu, appetite engine | Order Online |
| Order Online | `/order` | Pickup ordering flow (integration-ready cart) | Checkout |
| Our Story | `/story` | Craft + people storytelling, trust | Visit Us |
| Catering & Events | `/catering` | Sell + capture catering inquiries | Request a Quote |
| Visit | `/visit` | Location, hours, parking, contact, map | Get Directions |
| The Crumbs Club | `/club` | Loyalty + newsletter value proposition | Join Free |
| FAQ | folded into Catering + Visit | answer objections in context | — |
| 404 | `/*` | on-brand recovery | Back to Menu |

Deferred (architecture accommodates them): Blog/Journal, Gift Cards, Coffee Beans
e-commerce, Careers, additional Locations index, Events calendar.

**Why this shape:** 7 pages is enough to feel like a complete premium brand and
small enough that every page gets flagship-level polish. Café users overwhelmingly
want menu/hours/location/order — those get the shortest paths.

### Navigation
Desktop: left wordmark · center links (Menu, Story, Catering, Visit, Club) ·
right persistent "Order Online" pill button. Mobile: wordmark + Order pill +
hamburger opening a full-screen menu with large editorial type and location/hours
footer. Sticky, shrinks on scroll.

---

## PHASE 5 — WIREFRAMES (section by section)

### Home
1. **Hero** — full-viewport. Oversized serif headline ("Baked at dawn. / Gone by dusk."),
   sub-line, two CTAs (Order Online primary, See the Menu ghost). Cinematic imagery
   placeholder (warm, steam, texture). Motion: line-mask text reveal, slow image
   scale-in, scroll cue. Hierarchy: headline → CTA → image mood.
2. **Marquee strip** — slow horizontal ticker of signature items + "baked fresh daily".
   Playful beat between cinematic sections.
3. **Signature bakes** — editorial 3-up asymmetric grid of hero products, hover =
   image swap + price reveal. CTA: Full menu →.
4. **Craft story teaser** — split layout, large image + short manifesto paragraph,
   numbers strip (bakes daily / bean origin / est. year). CTA: Our story →.
5. **Visit band** — full-width map-toned section: address, hours (live "Open now"
   state), Get Directions. Conversion-critical; zero decoration overload.
6. **Catering teaser** — single wide image, one line, Request a quote →.
7. **Crumbs Club** — email capture with a real incentive ("A free cookie on us").
8. **Footer** — sitemap, hours, socials, contact, legal. Big wordmark sign-off.

### Menu
- Sticky category rail (Cookies, Bakes, Espresso, Drinks, Kids, Seasonal);
  scroll-synced highlighting; items as editorial cards (name, description, dietary
  tags, price); item detail = inline expand, not modal, on desktop; drawer on mobile.
- Every item has "Add to order" once ordering ships; until then "Order Online" CTA
  persists in the rail. Filters: vegan / gluten-free / nut-free.
- Motion: category crossfade, staggered card reveals, price counter tick on expand.

### Order Online
- Step 1: menu-mirrored item grid with add-to-cart; Step 2: slide-in cart drawer
  (edit quantities, pickup time selector); Step 3: checkout handoff — built
  integration-ready for Square/Toast/Stripe; at launch, order summary submits as an
  order request (no card entry on-site). Clear open/closed + prep-time messaging.

### Our Story
- Cinematic scroll narrative: founding line → timeline beats (parallax imagery) →
  the bakers (portrait grid with hover bios) → sourcing (bean + ingredient map
  moment) → values strip → Visit CTA.

### Catering & Events
- Hero with social proof line → offering tiers (boxes / spreads / full events) as
  editorial cards with "from" pricing → how-it-works 3 steps → gallery band →
  FAQ accordion → inquiry form (event type, date, headcount, budget band, message).
  Form is the page's only conversion; validated inline; success state with response-time promise.

### Visit
- Above the fold: address, live hours table with "Open now/Closes at" logic, Get
  Directions button, phone. Stylized map. Below: parking/transit notes, the space
  (photo strip), accessibility notes, contact form for everything-else.

### The Crumbs Club
- Value proposition (free cookie on signup, birthday treat, early access to
  seasonal menus) → how it works → signup form (name + email) → FAQ. Sets up a real
  loyalty integration later; at launch it's the newsletter with perks framing.

---

## PHASE 6 — VISUAL DIRECTION

### Palette
| Token | Hex | Use |
|---|---|---|
| `cream` | `#FAF4EA` | page background |
| `espresso` | `#221610` | primary text, dark sections |
| `chocolate` | `#4A2F1F` | secondary text, borders |
| `caramel` | `#C4854A` | accent, CTAs (AA-checked pairings only) |
| `butter` | `#F3D9A4` | soft fills, highlights |
| `berry` | `#8E3B46` | rare emphasis (badges, seasonal) |

Dark sections (espresso bg, cream text) alternate with light for cinematic rhythm.

### Typography
- **Display/headlines:** Fraunces (variable) — editorial serif with optical size +
  "wonk"/soft axes: literally premium-editorial *and* playful in one family.
- **UI/body:** a clean grotesque (e.g. General Sans / Inter) for menus, forms, meta.
- Scale: oversized display (clamp 3rem→7rem) against small, tracked-out uppercase
  labels — the editorial contrast that reads "expensive."

### Art direction
Warm light, close crops, texture (crumb, steam, glaze), shallow depth of field,
hands-in-frame human moments. No stocky smiling-at-camera shots. Placeholders at
launch: warm gradient/texture compositions with identical crops to the future shot list.

### Details
Soft-radius "cookie" pill buttons, thin rules, generous ~12-col grid with wide
margins, subtle paper-grain texture on cream sections, tiny cookie-bite corner
notch as a recurring brand mark. No glassmorphism — wrong material world for a bakery.

---

## PHASE 7 — INTERACTIONS

- **Lenis smooth scroll** (desktop only; native on touch; off under reduced-motion)
- **Text reveals:** masked line-by-line rise for display headlines (once, on enter)
- **Image reveals:** clip-path mask wipe + slow ken-burns settle
- **Parallax:** ±6–8% on hero/story imagery only — restraint is the point
- **Menu interactions:** scroll-synced category rail, card stagger (60ms), inline expand
- **Hover:** buttons fill-sweep + arrow nudge; cards lift 4px + image scale 1.03
- **Nav:** shrink-on-scroll; mobile menu = full-screen overlay with staggered links
- **Cart:** spring slide-in drawer, count badge pop
- **Page transitions:** quick fade-through (250ms) — never delays content
- **Loading:** one-time wordmark reveal ≤ 1.2s, session-cookied so it never repeats
- Every effect: transform/opacity only, IntersectionObserver-triggered, reduced-motion fallback = simple fade

---

## PHASE 8 — CONVERSION

| Target | Mechanism |
|---|---|
| Online orders | Persistent nav pill; menu→order friction near zero; open/closed clarity |
| Store visits | "Open now" live state on Home + Visit; one-tap directions; atmosphere imagery |
| Catering | Dedicated funnel; "from" pricing to qualify leads; response-time promise |
| Signups | Single incentive ("free cookie"), asked once per journey, never a popup on entry |
| Trust | Real hours, map, faces of the team, dietary transparency, reviews slot (post-launch) |
| Brand perception | The entire design system is the trust signal |

Anti-patterns banned: entry popups, autoplay sound, fake urgency, carousel heroes.

---

## PHASE 9 — DEVELOPMENT PLAN

1. **Foundation** — Next.js + Tailwind scaffold, design tokens, fonts, motion
   utilities (Lenis/GSAP wrappers, reduced-motion gate), layout grid, buttons, nav + footer
2. **Homepage** — all 8 sections, full motion pass
3. **Menu** — data model (`menu.ts`), category rail, cards, filters, expand interaction
4. **Order** — cart context, drawer, pickup flow, order-request submission
5. **Story + Visit** — scroll narrative; hours logic, map, contact
6. **Catering + Club** — inquiry form with validation; signup flow
7. **Polish pass** — page transitions, loading sequence, 404, micro-interaction sweep
8. **Ship pass** — Lighthouse/a11y audit, SEO metadata + JSON-LD, responsive QA
   (375 / 768 / 1280 / 1536), reduced-motion QA

Each phase ends runnable and reviewable in the browser.
