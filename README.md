# Travel Explorer

**Live site: [travel-explorer-one-xi.vercel.app](https://travel-explorer-one-xi.vercel.app)**

A polished, responsive travel **discovery** website: browse curated destinations, explore them by category and save the places you love. Built with a premium editorial travel-magazine aesthetic.

This project is built in stages. **All five stages are complete:** foundation and homepage, explore & search, details & favourites, global destination search, and the final polish & deployment pass.

## Project description

Travel Explorer helps people discover destinations around the world through beautiful photography and useful, well-written information. It is a discovery and inspiration platform, **not** a booking service: no flights, hotels, payments, accounts or backend.

## Technology stack

- [React 19](https://react.dev) with JavaScript (JSX)
- [Vite 8](https://vite.dev) for dev server and production builds
- HTML5 + CSS3 (design tokens as CSS custom properties, no CSS framework)
- [Lucide React](https://lucide.dev) for icons
- npm for package management
- LocalStorage is used for favourites
- [Nominatim / OpenStreetMap](https://nominatim.org) for worldwide place search (keyless, free)
- [Wikipedia Action API](https://www.mediawiki.org/wiki/API:Main_page) for overviews, images and nearby attractions (keyless, free)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
# open http://localhost:5173

# 3. Lint
npm run lint

# 4. Production build + local preview
npm run build
npm run preview
```

## Project structure

```text
travel-explorer/
├── index.html                  # Fonts, meta, root
├── public/
│   └── favicon.svg
└── src/
    ├── assets/
    │   └── images/             # Downloaded destination photography
    ├── components/             # Reusable building blocks
    │   ├── Navbar.jsx / .css
    │   ├── Footer.jsx / .css
    │   ├── DestinationCard.jsx / .css
    │   ├── CategoryCard.jsx / .css
    │   ├── FavouriteButton.jsx / .css
    │   ├── Gallery.jsx / .css
    │   ├── GlobalPlaceResults.jsx / .css  # Worldwide search results
    │   ├── Lightbox.jsx / .css
    │   └── SmartImage.jsx      # <img> with graceful fallback
    ├── data/
    │   ├── destinations.js     # Curated dataset + detail content + lookup helpers
    │   └── categories.js       # Travel categories (Beaches, Mountains, ...)
    ├── lib/
    │   ├── filterDestinations.js  # Pure search + category filtering
    │   ├── router.js           # Hash-route parsing (#/, #/destination/:id, #/favourites, #/place/...)
    │   ├── useHashRoute.js     # Current route hook
    │   ├── useFavourites.js    # LocalStorage favourites (cross-tab sync, dynamic places)
    │   ├── FavouritesContext.js
    │   ├── globalSearch.js     # Nominatim client (throttled + cached)
    │   ├── wikipedia.js        # Wikipedia overview / attractions client
    │   ├── useGlobalDiscovery.js  # Search + place-detail hooks
    │   └── formatCoords.js
    ├── pages/
    │   ├── DestinationDetail.jsx / .css
    │   ├── PlacePage.jsx / .css   # Dynamically discovered destinations
    │   ├── FavouritesPage.jsx / .css
    │   └── NotFoundPage.jsx / .css
    ├── sections/               # Homepage sections
    │   ├── HeroSection.jsx / .css
    │   ├── FeaturedDestinations.jsx / .css
    │   ├── ExploreCategories.jsx / .css
    │   ├── ExploreDestinations.jsx / .css
    │   └── TravelInspiration.jsx / .css
    ├── styles/
    │   ├── tokens.css          # Colour / type / spacing design tokens
    │   └── global.css          # Reset, primitives, accessibility helpers
    ├── App.jsx
    └── main.jsx
```

## Stage 1 — what is implemented

- **Foundation:** Vite + React scaffold, design tokens (warm ivory/cream/charcoal/olive/sand/gold palette, Cormorant Garamond + Manrope with system fallbacks), shared layout primitives.
- **Navigation bar:** sticky, with wordmark, links and a search pill; collapses to an animated, `aria-expanded`-controlled mobile menu.
- **Hero:** full-bleed Amalfi Coast photograph with contrast scrim, serif headline, supporting copy, polished (visual-only) destination search and an Explore Destinations anchor button.
- **Featured destinations:** six editorial cards (Bali, Kyoto, Paris, Santorini, Swiss Alps, Cappadocia) driven by `src/data/destinations.js`, with varied image ratios for a magazine feel and hover zoom/discover cues.
- **Explore by category:** five visual category cards (Beaches, Mountains, Cities, Nature, Adventure) driven by `src/data/categories.js`, with hover zoom. Real filtering comes in Stage 2.
- **Travel inspiration:** editorial split section with image, quote and link.
- **Footer:** charcoal footer with brand, tagline, nav links, social icons and copyright.
- **Responsive:** considered layouts at desktop / laptop / tablet / mobile (320 px tested), lazy-loaded images with `object-fit` cropping, no horizontal overflow.
- **Accessibility & quality:** semantic landmarks, single `h1` with ordered headings, skip link, focus-visible styles, alt text, `prefers-reduced-motion` support, keyboard-operable menu, ESLint clean.

## Stage 2 — what is implemented

- **Full collection:** the dataset grew from 6 featured places to 11 destinations (Bali, Kyoto, Paris, Santorini, Swiss Alps, Cappadocia, Marrakech, Lisbon, Hanoi, Reykjavík, Patagonia), each tagged with one or more categories and a region.
- **Working search:** filter destinations by name, country or region, case-insensitive, from the Explore section, the hero search or the navbar search pill (both jump to Explore and focus the input).
- **Category filters:** filter chips in the Explore toolbar plus the five homepage category cards (now buttons with `aria-pressed` state) that filter and scroll to the collection. Chips toggle off, "All" resets.
- **Results feedback:** live result count (`role="status"`) and a designed empty state with a "Clear search & filters" reset when nothing matches.
- **Pure filter logic:** `src/lib/filterDestinations.js` keeps search + category matching free of JSX so it is easy to test.

## Stage 3 — what is implemented

- **Destination detail pages:** every card links to `#/destination/<id>`, with a full-bleed hero, an editorial introduction, "good to know" facts (best time, ideal stay, approximate coordinates), category tags, attractions and a related-destinations section.
- **Attractions & galleries:** each destination has two curated attractions and a photo gallery built from the downloaded imagery. The gallery opens an accessible lightbox (keyboard `Escape` / arrow keys, focus restore, body scroll lock).
- **Favourites:** a heart on every card and detail hero saves destinations to LocalStorage (`travel-explorer:favourites`), synced across tabs. The Navbar shows a live count and links to the `#/favourites` collection page, which has an empty state and a two-step "clear" action.
- **Routing:** a tiny dependency-free hash router (`src/lib/router.js`) keeps the static build deployable anywhere: `#/` home, `#/destination/:id`, `#/favourites`, plus a not-found page. Existing section anchors (`#explore`, `#categories`) still work and land correctly from any page.
- **SPA details:** per-route document titles, scroll/focus management on navigation, and resilient hero images that fall back gracefully.

## Stage 4 — what is implemented (global destination search)

- **Search the world, not just the collection:** typing in the Explore search (or the hero/navbar search) now also queries Nominatim/OpenStreetMap and shows matching cities, towns and countries in a "Worldwide discovery" panel, in addition to the curated results. The panel has its own loading skeletons, empty state, error state with retry, and OSM/Wikipedia attribution.
- **Dynamic destination pages:** every worldwide result opens `#/place/<name>?lat=..&lon=..&id=..`, a full page with a hero (real Wikipedia lead image when available), a quoted Wikipedia overview, nearby attractions pulled live from Wikipedia's geosearch, coordinates, and OpenStreetMap / Wikivoyage links.
- **Honest fallbacks:** nothing is invented. If Wikipedia has no article or no nearby places, the page says so and still shows the verified coordinates and map links. API errors surface with a retry button instead of silently failing.
- **Favourites for discovered places:** dynamic places save a self-contained snapshot (id, name, country, coordinates, image) to LocalStorage in `travel-explorer:favourites`, so they survive reloads without re-querying the APIs. Curated favourites keep their compact form, so existing saved data stays valid. The favourites grid renders both kinds; dynamic cards fall back to a styled placeholder when no image was stored.
- **Responsible API usage:** Nominatim calls are debounced (550 ms), serialised with a 1.1 s minimum gap per the OSM usage policy, and cached per session. Wikipedia responses are cached too. See the section below for limits.

## Global destination search: APIs, configuration and limitations

**No API keys are required** for any of this; it works out of the box after `npm install`. The two integrations:

1. **Nominatim (OpenStreetMap)** — `src/lib/globalSearch.js`. Searches cities, towns, villages, islands, countries and regions by free text. Returns coordinates, country and a stable id. Terms of use: max ~1 request/second, identify your app, and cache results (we do all three). Results are © OpenStreetMap contributors (ODbL) and need attribution, which the results panel includes.

2. **Wikipedia Action API, English by default** — `src/lib/wikipedia.js`. Resolves a place to its article via geosearch (nearest geotagged article within 10 km, fallback to exact title), then pulls the lead image, short description, intro extract and nearby attractions (geosearch within 10 km, excluding the place itself and admin/transport listings). Content is CC BY-SA; the dynamic page links to the source articles and notes the licence.

**Configuration** — copy `.env.example` to `.env` if you want to change the Wikipedia language for dynamic pages (only an optional nicety; no keys needed):

```
VITE_WIKI_LANGUAGE=en   # e.g. de, fr, es, it, pt, ja, zh…
```

Note the `.env` files are gitignored; only `.env.example` is committed.

**Keeping keys secure** — there are no secrets today. If you add a keyed API later: never put an API key in a `VITE_` variable, because Vite inlines `VITE_*` values into the public JavaScript bundle and they are visible to anyone. Instead front it with a tiny serverless proxy (e.g. a Vercel/Netlify Edge function) that reads the key from a real (non-`VITE_`) environment variable, and call that proxy from the browser.

**Limitations to expect**

- Search quality depends on OpenStreetMap coverage; small or very new places can be missing, and ambiguous names may surface a different city of the same name first.
- Wikipedia coverage varies by region; smaller places may have no article, no image, or no geotagged attractions, in which case the page shows the verified data and a clear note rather than fabricated content.
- A hotlink-sensitive image host could 403 on the Wikipedia thumbnail URL if the site is heavily crawled; the hero falls back to the designed dark hero without breaking the page.
- Rate limits: Nominatim explicitly asks for at most 1 request/second and may throttle heavy or unthrottled use. This app self-throttles and caches; a production site with heavy search should add a server-side cache/proxy.
- Everything is subject to the APIs' own terms: review the Nominatim usage policy and Wikimedia terms before public deployment.

## Image sourcing & attribution

All photography is real travel imagery downloaded from **Wikimedia/Wikipedia** (via the Wikipedia page-image API) into `src/assets/images/`, so the site works offline and avoids runtime hotlinking. Source articles: Amalfi Coast (hero), Bali, Kyoto, Paris, Santorini, Matterhorn (Swiss Alps), Cappadocia, Marrakech, Lisbon, Hanoi, Reykjavík, Fitz Roy (Patagonia), Beach, Alps, City, Nature, Hiking (Adventure), Travel (inspiration), plus one or two attraction shots per destination (Tanah Lot, Ubud, Fushimi Inari, Kinkaku-ji, Eiffel Tower, Louvre, Oia, Fira, Matterhorn, Jungfraujoch, Göreme, Uçhisar, Jemaa el-Fnaa, Koutoubia, Belém Tower, Jerónimos, Hoàn Kiếm, Temple of Literature, Hallgrímskirkja, Gullfoss, El Chaltén, Perito Moreno).

Wikimedia files are typically CC BY-SA; before publishing beyond a portfolio, open each image's file page on Wikimedia Commons and include the author and licence in the credits. Images were resized/re-encoded locally (hero 1920 px, others 1600 px, quality 82) for performance.

## Roadmap

- **Stage 1 — Foundation & homepage** ✅
- **Stage 2 — Explore & search** ✅
- **Stage 3 — Details & favourites:** destination detail pages, attractions, galleries, LocalStorage favourites ✅
- **Stage 4 — Global destination search:** Nominatim + Wikipedia search, dynamic place pages, favourites for discovered places ✅
- **Stage 5 — Polish & deployment:** accessibility/performance pass, route-level code splitting, SEO metadata, deployment docs ✅

## Deployment

The app is a static SPA with hash routing (`#/...`), so every host serves the same `index.html` and no rewrite rules are required. Asset URLs are relative (`base: "./"` in `vite.config.js`), so one build works both at a domain root and under a subpath.

Build once, then deploy the `dist/` folder:

```bash
npm ci
npm run build   # output in dist/
npm run preview # verify the production build locally first
```

**Vercel** (recommended for this repo)
1. Push the repo to GitHub/GitLab and import it in Vercel, or run `npx vercel` from the project root.
2. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
3. No environment variables are required. `VITE_WIKI_LANGUAGE` is optional.
4. Hash routes need no rewrites; a catch-all rewrite to `/index.html` is harmless if you add one.

**Netlify**
1. Import the repo in Netlify, or drag-and-drop the built `dist/` folder for a manual deploy.
2. Build command `npm run build`, publish directory `dist`.
3. Optional `netlify.toml` in the repo root:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   ```

**GitHub Pages** (project site, `https://<user>.github.io/<repo>/`)
1. `npm run build` and publish the contents of `dist/` to the `gh-pages` branch (e.g. with `npx gh-pages -d dist`), or use Actions: `actions/checkout` → `actions/setup-node` → `npm ci` → `npm run build` → `actions/deploy-pages` with `dist` as the artifact.
2. In repo settings → Pages, set the source to the deploying branch or "GitHub Actions".
3. Relative asset URLs make the subpath work without changing `vite.config.js`.

**Any static host** (S3, Cloudflare Pages, nginx, Apache): upload `dist/`; no server-side routing or API keys are needed. The Nominatim and Wikipedia calls go directly from the browser to their public APIs.

**Deployment notes & SEO limits**
- Relative asset URLs (`./assets/…`) keep the build host-agnostic, but some crawlers resolve `og:image` better with an absolute URL. If your host is fixed, you can hard-code `https://your-domain/og-image.jpg` in `index.html`.
- This is a client-side application. Per-route titles and meta descriptions are set at runtime from JavaScript, so hash routes (`#/destination/paris`) are **not** server-rendered and will not appear as separate pages in search results — crawlers see the homepage shell and metadata. The homepage-level Open Graph / Twitter card, description, theme colour and favicon work as normal static metadata. For full SEO you would need prerendering or a framework with SSR, which is deliberately out of scope here.

## Scope boundaries

No flight/hotel booking, payments, authentication, dashboards, backend, admin panels or databases. Destination discovery only.
