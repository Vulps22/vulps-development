# vulps.co.uk — Revamp Plan
## Personal Portfolio → Vulps Development Product Studio

---

## What's Changing (and Why)

The current site presents "Vulps" as an individual developer with a portfolio of personal projects. The new site needs to present **Vulps Development** as a product studio with live, actively-used Discord bots. The tone shifts from "here's what I built" to "here's what we make".

---

## Pages / Structure

### Current
```
index.html          ← single page portfolio
projects/           ← individual project detail pages
```

### New
```
index.html          ← studio homepage
products/
  encourage.html    ← Project Encourage detail
  timey.html        ← Timey Zoney detail
  shelf.html        ← Shelf (formerly LFGameSync) detail
changelog.html      ← News & updates across all products
```

---

## Homepage Sections (index.html)

### 1. Nav
- Logo: Vulps Development (fox/fire logo + wordmark)
- Links: Products, About, Changelog, Status, Community (Discord)
- CTA button: "Join Community" → discord.vulps.co.uk

### 2. Hero
- Tagline: **"Safer. Smarter. Closer."**
- Subtext: Something drawn from the manifesto — the *why* behind Vulps Development
- Two CTAs: "Browse Products" + "Join Community"
- Background: Dark with subtle gradient using brand orange/amber

### 3. Products
Three cards, one per bot:

| Bot | Stats | CTA |
|-----|-------|-----|
| Project Encourage | 11,600+ servers | Invite + Learn More |
| Timey Zoney | Active | Invite + Learn More |
| Shelf (LFGameSync) | In development / rebrand | Learn More |

Each card: name, short description, key stat badge, invite link + detail page link.

### 4. Mission / About
- Who is Vulps Development
- Values from the manifesto (Safer, Smarter, Closer — what each means)
- Keep it short: 2–3 paragraphs max

### 5. Latest News
- 3 most recent changelog entries (one per product or general)
- "View all updates" → changelog.html

### 6. Status Bar
- Small strip linking to status.vulps.co.uk
- Live "All systems operational" indicator (can be static text with a link for now)

### 7. Community
- Discord invite card
- Brief pitch: "Join 11,600+ servers already using our bots"

### 8. Footer
- Logo
- Links: Products, Changelog, Status, Discord, GitHub
- Copyright: © 2025 Vulps Development

---

## Branding / Design

| Element | Value |
|---------|-------|
| Background | `#0d0d0d` (near black) |
| Surface | `#111827` (Tailwind gray-900) |
| Card | `#1f2937` (Tailwind gray-800) |
| Accent (primary) | `#f97316` (orange-500 → matches logo) |
| Accent (secondary) | `#fbbf24` (amber-400) |
| Text | White / gray-300 |
| Font | Keep Inter |

Replace indigo buttons with orange/amber gradient buttons to match the logo palette.

---

## Content Removals

These are personal portfolio items that don't belong on a studio site:
- "About Me" personal bio section
- Vortex Evader project card
- TrackMyMiner project card
- Personal profile picture

---

## Tech Stack

Keep it simple — the current HTML + Tailwind CDN approach is fine for a static studio site. No need to introduce a framework.

Additions:
- A `changelog.json` or simple `changelog.html` for the news section
- Possibly a small JS fetch to pull the latest changelog entry onto the homepage

---

## Product Detail Pages (products/)

Each page should have:
- Hero with product logo/banner
- What it does (1 paragraph)
- Key features (3–5 bullets)
- Stats (servers, users where available)
- Invite / add to server button
- Changelog for that specific product
- Link back to main site

---

## Outstanding Decisions Needed

1. **Manifesto content** — needs to be reviewed to write the Mission section copy
2. **Shelf branding assets** — does Shelf have a logo yet?
3. **Encourage/Timey invite links** — confirm current invite URLs
4. **gamer.vulps.co.uk** — is this live yet, or still pointing to lfgamesync.co.uk?
5. **Changelog format** — manual HTML updates, or a JSON file that gets rendered by JS?

---

## Build Order

1. Update `index.html` — new nav, hero, products section, mission, footer
2. Add changelog section to homepage
3. Create `products/encourage.html`
4. Create `products/timey.html`
5. Create `products/shelf.html`
6. Create `changelog.html`
7. Update assets (swap personal photo for VD logo throughout)
8. Test mobile responsiveness
