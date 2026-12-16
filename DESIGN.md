# Design

Visual system for the Travis Drilling site. See [PRODUCT.md](PRODUCT.md) for strategy and voice. Register: **brand** (an informational marketing site).

## Principles

- **It should feel like a local, farm-country family business.** The reference points are the sign at the end of a lane, the lettering on a truck door, the card pinned up at the co-op, and photos on an office wall. Not a tech company, not an agency portfolio: no oversized type, no scroll effects, no dark mode, no clever concepts.
- **Identity is the logo: black + Deep Sky Blue**, warmed up with prairie neutrals taken from the job-site photos (snow, straw, wheat, soil).
- **Plainspoken, not promotional.** No slogans, no marketing eyebrows. Headings are short and literal ("What we do", "Service area", "Get an estimate").
- **Legible first.** Built for older / rural visitors on phones with weak signal.
- **A real photo in every section.** The crew, the trucks, and the rig are the proof that this is a real local outfit.

## Information architecture

Each concept has one owner, ordered by what visitors come for:

| Job                      | Owner                                                    |
| ------------------------ | -------------------------------------------------------- |
| Do they do my job?       | Home `#services`                                         |
| Do they serve my area?   | Home `#area`                                             |
| Call them                | `CallButton`, pinned in the header on every page         |
| Other ways to reach them | `/Contact` (phone, email, location); footer as reference |
| Who is the company?      | Home `#about`                                            |

- Nav and footer share one link list (`navItems` in `src/lib/site.ts`): Services, Service area, About, Contact. Phone, email, and location also live only in `site.ts`.
- There is no standalone About page: it repeated Home without adding facts. `/About` (any casing) redirects to `/#about` in `src/hooks.server.ts`; lowercase `/contact` redirects to `/Contact`. If the owner supplies facts that only an About page can hold (who runs it, how long), restore the page and drop the redirect.
- Unknown URLs get a branded not-found page (`src/routes/+error.svelte`) with the call button and a way home.

## Color

Tokens are defined in `src/app.css` under `@theme`.

| Token                | Value              | Role                                                                                       |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------------ |
| `--color-brand`      | `#00bfff`          | Logo blue. The call button, heading rules, the sign's pinstripe. **Fixed — never change.** |
| `--color-brand-deep` | `#0077a3`          | Accessible blue for text/links on white and snow (≥4.5:1). Not on straw.                   |
| `--color-ink`        | `#231c15`          | Warm soil black. Headings, sign borders, footer.                                           |
| `--color-snow`       | `#fbf8f2`          | Page background.                                                                           |
| `--color-straw`      | `#f1e7cf`          | Alternate section band (Service area, Get an estimate).                                    |
| `--color-wheat`      | `#c79a4b`          | Dividers and list markers. Decoration only, never text.                                    |
| neutrals             | Tailwind `stone-*` | Body text (`stone-700/800`), borders (`stone-200/300`). Warm greys, never `slate-*`.       |

Contrast rules that must hold:

- The call button is `bg-brand` + **`text-ink`**. White on `#00bfff` fails contrast — never use it.
- Blue _text_ uses `brand-deep`, and only on white or snow. On straw, links are `text-ink` with a blue underline.

## Typography

Self-hosted in `static/fonts/`, declared in `src/app.css`.

- **Display — Besley** (`--font-display`), a Clarendon, variable weight 400–900. All headings, at 700 (800 for the name on the hero sign). Clarendons are the face of farm gate signs, truck doors, and small-town storefronts, which is the feeling the site is after.
- **Body — Atkinson Hyperlegible** (`--font-sans`), 400/700. Chosen for legibility (older / rural / low-signal readers).

Hierarchy: `text-3xl sm:text-[2.5rem]` for section headings, `text-4xl` to `text-6xl` for the name. Nothing larger: oversized type reads as a tech or agency site. Body at `text-lg` with relaxed leading.

## Layout

- Container: the `page-container` utility in `app.css` (`max-w-7xl`, `px-5 sm:px-6 lg:px-8`) for nav, sections, and footer so left edges line up.
- Section rhythm: `py-20 sm:py-28`, alternating `snow` and `straw` bands, ending in the `ink` footer with a blue top edge.
- **The sign** (`sign` utility in `app.css`): a white board with a soil-black edge and a blue pinstripe. It carries the name and the call button over the hero photo, "Get an estimate" at the bottom of Home, and the contact details on `/Contact`. Use it only for those: it is the place the phone number lives, not a general card.
- **Prints** (`print` utility): every photo outside the hero sits in a white border with a soft shadow, like a print on an office wall. Photos are never tilted, masked, or overlaid with text.
- Home sections after the hero are plain two-column rows, words on one side and a print on the other, stacking on phones with the words first.
- Each section heading gets a short blue rule (`h-1.5 w-16 bg-brand`). Use `SectionHeading.svelte`. Sections are left-aligned; only the hero sign is centered, as a sign would be.
- **Services are a plain list** — a blue water drop, the service name, one factual line — in two columns with dashed wheat dividers. No icon set, no cards.
- Service area is a plain multi-column town list (Onoway first, then alphabetical) followed by one line with a call link for towns not listed.
- **Corner radius:** buttons and labels use `rounded-md` (6px); the sign is slightly rounder (10px). Prints and rules are square.

## Imagery

- Full-size originals of owner-supplied photos are kept in `static/img/originals/`. Web-sized `.webp` crops made from them sit in `static/img/`; pages only ever load the crops.
- Where each photo is used: frost sunrise (Home hero, Contact), crew at the mast (What we do), hilltop (Service area, cropped to leave out another company's pickup), treeline with the lettered truck (About), sunset (Get an estimate).
- The hero photo is shown clear, with no scrim and no text on it. The sign overlaps only the snow at its bottom edge.
- Alt text describes the real scene ("Travis Drilling's rig and trucks on a frosted field at sunrise").

## Motion

- None beyond hover and focus states and the pressed state of the call button. No entrance animations, no scroll effects.
- `prefers-reduced-motion: reduce` is honored globally in `app.css`.

## Components

- `src/lib/site.ts` — phone, email, location, nav links, canonical paths. The only place they are written.
- `src/lib/Navbar.svelte` — a solid white bar pinned on every page, with the logo at a readable size. Marks the current page (Contact) or the Home section being read. The phone header always shows the call button next to the menu.
- `src/lib/CallButton.svelte` — the one call-to-action: logo blue with ink text and a darker bottom edge so it reads as a button you press, `sm` (header) and `lg` (page) sizes.
- `src/lib/CopyEmailButton.svelte` — tapping the address copies it (owner's choice over mailto). A visible "Copy" label turns into "Copied" in place; screen readers get a status message.
- `src/lib/SectionHeading.svelte` — heading + blue rule + optional lead.
- `src/lib/Footer.svelte` — `ink` background with a blue top edge, brand-blue contact icons, three columns (brand / contact / pages, same list as the nav).
