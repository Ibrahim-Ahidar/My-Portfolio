# Performance, SEO and accessibility pass

**Goal:** faster first paint and lighter pages with the same design, animations and behaviour.

## Baseline (live site, Lighthouse)
| | Perf | A11y | Best practices | SEO | FCP | LCP | Weight |
|---|---|---|---|---|---|---|---|
| Mobile | 90 | 93 | 100 | 100 | 2.9 s | 2.9 s | 2,332 KiB |
| Desktop | 87 | 94 | 100 | 100 | 1.0 s | 2.3 s | 2,593 KiB |

## Phases, by impact
1. **Images:** WebP with responsive widths; no portrait download where it is hidden (900px and below); small favicons. Proof: byte totals, side-by-side screenshots.
2. **Fonts:** self-host the same Inter files, preload latin. Proof: no Google Fonts requests.
3. **Prerender:** the build writes the page's HTML into `index.html`, and React hydrates it. Proof: content in the raw HTML, no hydration errors.
4. **JavaScript:** load Swiper only near the projects; stable context values; no desktop-to-mobile state flip. Proof: chunk sizes, sliders still work.
5. **Caching:** hashed assets immutable; a missing asset must return 404, not the page. Proof: response headers after deploy.
6. **SEO and accessibility:** `main` landmark, accessible names, closed drawer not focusable, current project list in structured data. Proof: Lighthouse.

## Edge cases
- Images that finish loading before hydration never fire `onLoad`, and must still appear.
- Dark theme must not flash; the server render cannot know the theme.
- With JavaScript off, reveal-animated content must be visible.

## Out of scope
Redesign, brand colour changes, a new social share image, the `frontEnd` gitlink.

## Rejected
- Moving to Next.js or Astro: a rewrite for one static page.
- Splitting translations per language: only a few KB, and it adds a delay when switching.
- An image plugin: a one-off conversion needs no new dependency.
