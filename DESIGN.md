# Design

Visual system for the Travis Drilling site. See [PRODUCT.md](PRODUCT.md) for strategy and voice. Register: **brand** (an informational marketing site).

## Principles

- **Identity is the logo: black + Deep Sky Blue.** The whole palette is built from the two colors already in the logo. Differentiation from generic contractor sites comes from type, spacing, restraint, and real photos, not from new colors.
- **Its own style comes from the logo.** The logo is heavy black capitals with blue bars above and beside the lettering. The site repeats that: heavy Archivo headings, blue bars as rules and list markers. No borrowed themes (no startup look, no "rustic farm" props).
- **Plainspoken, not promotional.** No invented slogans, no marketing eyebrows, no decorative flourish. Headings are short and literal ("What we do", "Service area", "Get an estimate"). The owner's motto is the one slogan.
- **The photos do the showing.** Square corners, no frames, no filters, no text over the trucks.
- **Life comes from real things, not effects.** The owner found a plainer version flat but does not want it made "artificially better". Add interest with bigger photos, the motto, and contrast in size and tone; not with shadows, gradients for show, animation or decoration.
- **Legible first.** Built for older / rural visitors on phones with weak signal.

## Information architecture

Each concept has one owner, ordered by what visitors come for:

| Job                      | Owner                                                    |
| ------------------------ | -------------------------------------------------------- |
| Do they do my job?       | Home `#services`                                         |
| Do they serve my area?   | Home `#area`                                             |
| Call them                | `CallButton`, pinned in the header on every page         |
| Other ways to reach them | `/Contact` (phone, email, location); footer as reference |
| Who is the company?      | Home `#about`                                            |

- Home runs in the motto's order: About, Service area, What we do, then the phone number. The hero already says what the company does and carries the call button, and the menu and the hero's "Our services" link jump straight to the services list.
- Nav and footer share one link list (`navItems` in `src/lib/site.ts`): Services, Service area, About, Contact. Phone, email, and location also live only in `site.ts`.
- There is no standalone About page: it repeated Home without adding facts. `/About` (any casing) redirects to `/#about` in `src/hooks.server.ts`; lowercase `/contact` redirects to `/Contact`. If the owner supplies facts that only an About page can hold (who runs it, how long), restore the page and drop the redirect.
- Unknown URLs get a branded not-found page (`src/routes/+error.svelte`) with the call button and a way home.

## Color

OKLCH-friendly hex tokens, defined in `src/app.css` under `@theme`.

| Token                | Value              | Role                                                                                  |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| `--color-brand`      | `#00bfff`          | Logo blue. Fills, icons on dark, the call-to-action button. **Fixed — never change.** |
| `--color-brand-deep` | `#0077a3`          | Accessible blue for text/links/icons on light surfaces (≥4.5:1 on white).             |
| `--color-ink`        | `#0b1117`          | Logo black. Dark sections (hero, contact, footer), headings.                          |
| neutrals             | Tailwind `slate-*` | Body text (`slate-600/700`), surfaces (`white`, `slate-50`), borders (`slate-200`).   |

Contrast rules that must hold:

- The call button is `bg-brand` + **`text-ink`** (black on Deep Sky Blue). White on `#00bfff` fails contrast — never use it.
- Blue _text_ on a light surface uses `brand-deep`, not `brand`.

Strategy: **restrained** — white/`slate-50` surfaces alternating with `ink` bands, blue used as a deliberate accent (one underline rule per section heading, icons, the CTA).

## Typography

Loaded via Google Fonts in `src/app.html`.

- **Display — Archivo** (`--font-display`), weights 400–900. All headings. Sturdy industrial grotesque; steel-stamped / signage feel. Headings use `letter-spacing: -0.02em` and `text-wrap: balance`.
- **Poster — League Gothic** (`--font-poster`). The motto and the big phone number only. A tall American gothic, the face of auction bills and truck doors; chosen because the owner found the motto odd in the heading face. Never for headings or body.
- **Body — Atkinson Hyperlegible** (`--font-sans`), 400/700 + italics. Chosen for legibility (older / rural / low-signal readers); doubles as the accessibility commitment.

Hierarchy: fluid heading sizes via Tailwind responsive steps (`text-3xl sm:text-4xl` for sections, up to `text-5xl/7xl/8xl` for the hero h1). Body at `text-lg` with relaxed leading.

## Layout

- Container: the `page-container` utility in `app.css` (`max-w-7xl`, `px-5 sm:px-6 lg:px-8`) for nav, sections, and footer so left edges line up. Hero copy narrows to `max-w-3xl`.
- Section rhythm: `py-20 sm:py-28`, alternating `white` / `slate-50` / `ink` backgrounds.
- Each section heading gets a short blue underline rule (`h-1 w-14 bg-brand`) instead of an uppercase eyebrow. Use `SectionHeading.svelte`; all sections are left-aligned.
- **Hero:** on desktop the sunrise photo fills the section and the name, one-line description and call button sit in the sky above the trucks, with only the sky darkened. Below `lg` the photo stands alone and the same text follows on an `ink` panel, so nothing covers the trucks.
- **The motto runs the page.** Its three lines open the three Home sections, in the owner's order: _Eat Beef_ opens About (who we are), _Burn Diesel_ opens Service area (where we drive to), _Drill_ opens What we do. This is the site's one big idea; do not add a second.
- **Motto bands (`MottoBand.svelte`):** each line is lettered in white League Gothic capitals into the sky of a full-width job photo, and masked with a "sky map" of the same photo so the rig, trees and trucks stand in front of the letters (a magazine title behind the cover subject). Positions are set per photo so the mast stands between words or under a letter and never hides one. Sizes are in `cqw`, so phone and desktop compositions scale exactly. The photo crops and masks are made together by a script (see Imagery).
- **Text under each band:** heading on the left, content on the right from `lg` up; stacked on phones. The About text is set large. Services are a plain two-column list under a 2px `ink` rule: title + one factual line, no icons (rows of line icons read as a software site).
- Service area is a multi-column town list in bold Archivo (Onoway first, then alphabetical) with a short blue bar before each town, followed by one line with a call link for towns not listed.
- **Contact:** the phone number itself, in League Gothic at truck-door size in logo blue, is the call link.
- **Corner radius:** a small, consistent radius softens the hard industrial edges without going soft/pill. Buttons and labels use `rounded-md` (6px). The square section underline rules (`h-1 w-14 bg-brand`) and full-bleed image blocks stay sharp.

## Imagery

- Owner-supplied job-site photos: originals in `static/img/originals/`, web crops in `static/img/`. Home uses the frost sunrise for the hero and three motto bands: crew at the rig (Eat Beef), sunset with the trucks' lights on (Burn Diesel), rig by the poplars from the air (Drill). Each band has a tall crop for phones, a wide crop from 640px up, and a `_sky` mask for each. The hilltop photo is not used yet.
- Alt text describes the real scene in plain words.
- New photos from the owner: add the original, make a crop, swap the `src`.

## Motion

- One orchestrated hero load: h1 → paragraph → buttons rise/fade in via the `.rise` keyframe (staggered `animation-delay`). No fade-on-scroll on every section.
- `prefers-reduced-motion: reduce` is honored globally in `app.css` (animations collapse to instant, smooth-scroll off).

## Components

- `src/lib/site.ts` — phone, email, location, nav links, canonical paths. The only place they are written.
- `src/lib/Navbar.svelte` — pinned on every page. Transparent over the Home hero (white logo) until the visitor scrolls or opens the menu, then solid white. Marks the current page (Contact) or the Home section being read. The phone header always shows the call button next to the menu.
- `src/lib/CallButton.svelte` — the one call-to-action: logo blue with ink text, `sm` (header) and `lg` (page) sizes.
- `src/lib/CopyEmailButton.svelte` — tapping the address copies it (owner's choice over mailto). A visible "Copy" label turns into "Copied" in place; screen readers get a status message.
- `src/lib/SectionHeading.svelte` — heading + blue rule + optional lead.
- `src/lib/Footer.svelte` — `ink` background, brand-blue contact icons, three columns (brand / contact / pages, same list as the nav).
