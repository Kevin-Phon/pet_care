# Copilot Instructions for `pet_care`

## Project Shape
- This is a single-page Next.js App Router site for a pet grooming studio.
- Main entry points are `app/layout.jsx`, `app/page.jsx`, `components/Carousel.jsx`, and `app/globals.css`.
- Keep changes aligned with the existing landing-page structure: hero, trust strip, services, interior carousel, pricing, care, location, reviews, and booking.
- Navigation, section IDs, and call-to-action anchors are intentionally linked together; update them in sync.

## Architecture and Data Flow
- `app/page.jsx` is mostly static content assembled from local arrays (`services`, `interiorSlides`, `packages`, `reviews`) and mapped into sections.
- `components/Carousel.jsx` is a client component using React hooks; keep it isolated from server-only code.
- The booking form is presentational only (`action="#"`); there is no API route, database, or form submission pipeline yet.
- External content is loaded directly in the page from remote image URLs and a Google Maps embed.

## Coding Patterns to Preserve
- Use the `@/*` alias from `jsconfig.json` for imports like `@/components/Carousel`.
- When using `next/image`, provide explicit `width`, `height`, and `sizes` props as the page currently does.
- Keep component data close to the section that uses it unless it becomes reusable across the page.
- Prefer semantic HTML and section-based markup over introducing extra wrapper components.
- Keep class names consistent with the existing CSS section naming (`hero`, `services`, `price-card`, `location-grid`, `booking-grid`, etc.).

## Styling Conventions
- All global styling lives in `app/globals.css`; there is no CSS module or utility framework here.
- The design uses CSS custom properties (`--ink`, `--paper`, `--clay`, `--teal`, etc.) and responsive grids.
- Responsive behavior is mostly handled in `app/globals.css` with breakpoints at 860px and 520px.
- If you add a new layout section, follow the established pattern: shell wrapper, section heading, then a grid/card layout.

## Carousel-Specific Rules
- `components/Carousel.jsx` is the only interactive client component in the current codebase.
- Preserve its hover/focus pause behavior, autoplay interval, and circular index handling.
- Keep button labels accessible (`controlsLabel`, `dotLabel`, `previousLabel`, `nextLabel`) when adding new carousel instances.

## External Dependencies and Integration Points
- Remote images are only allowed from `cdn.pixabay.com` and `images.unsplash.com` in `next.config.mjs`; add new hosts there before using them.
- The site embeds Google Maps in the location section and links out to Maps in a new tab with `rel="noreferrer"`.
- `app/layout.jsx` currently sets the document metadata and imports the global stylesheet; extend metadata there if the site title or description changes.

## Developer Workflow
- Use `npm run dev` for local development, `npm run build` for production validation, and `npm run lint` for lint checks.
- ESLint is configured with `eslint-config-next/core-web-vitals`; keep code compatible with Next.js App Router and modern React.
- The project currently uses JavaScript/JSX only; do not introduce TypeScript unless the repo is being migrated intentionally.

## Practical Guardrails
- Avoid introducing backend assumptions, state management libraries, or unnecessary abstraction for this mostly static site.
- Keep edits focused and visually consistent with the existing warm, editorial styling.
- When changing content or layout, verify the matching CSS in `app/globals.css` so the page stays responsive.
