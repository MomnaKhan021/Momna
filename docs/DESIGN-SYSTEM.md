# Design System: Momna Waryam Khan Portfolio

Theme: **Black & Gold luxe**. Warm black surfaces, metallic gold accents, champagne text. All values live in `app/globals.css` (`@theme`) so a re-skin is a one-place change.

## 1. Tokens

### Colour (`@theme`)
| Token | Value | Use | Contrast on `ink` |
| --- | --- | --- | --- |
| `ink` | `#0b0a08` | Page background | n/a |
| `panel` | `#14120e` | Cards, bands | n/a |
| `raise` | `#1c1913` | Hover / raised surface, media backing | n/a |
| `line` | `rgba(212,175,55,.20)` | Borders, dividers | decorative |
| `bone` | `#f6efe0` | Primary text | 17.3:1 |
| `mute` | `#b8ae94` | Secondary text | 9.0:1 |
| `accent` | `#d4af37` | Gold: links, eyebrows, focus | 9.4:1 |
| `iris` | `#f5d97a` | Light-gold highlight | high |
| `onaccent` | `#14100a` | Text on gold buttons | 9.0:1 on gold |

`#0b0a08` is repeated once in `app/layout.js` as `themeColor` (a `<meta>` tag can't read CSS variables). Keep it in sync with `ink`.

### Typography
- Display: **Fraunces** (`.font-display`), body: **Manrope**.
- Section title: `.h2` (36px → 60px at `md`). Closing CTA: `.h2 .h2-xl` (40 → 72px).
- Hero headline: 41px → 88px (the only deliberate off-scale size).
- Eyebrow: `.eyebrow` (12px, uppercase, 0.22em tracking, gold). **Minimum text size is 12px (`text-xs`).**

### Spacing and frames
| Class | Meaning |
| --- | --- |
| `.wrap` | Page container: max 80rem, 16px side padding (24px from `sm`) |
| `.wrap-narrow` / `.wrap-video` | 56rem / 64rem containers |
| `.section-y` | Vertical rhythm: 80px mobile, 128px from `md` |
| `.section-b` | Bottom-only version of the above (joined sections) |
| `.band` | Alternate tinted section with top/bottom hairlines |

Every home-page section is `<section class="wrap section-y">` or `<section class="band"><div class="wrap section-y">`. Do not hand-write paddings.

### Radius, elevation, motion
- Radius: `rounded-2xl` (cards, media), `rounded-3xl` (large panels/forms), `rounded-full` (buttons, chips).
- Elevation: gold-tinted glow on card hover; `.btn-primary` carries a soft gold shadow.
- Motion: `Reveal` (fade up 24px, 0.7s), `.gold-text` shimmer (7s), `.sparkle` twinkle. **All motion respects `prefers-reduced-motion`.**

## 2. Components

| Component | Variants / props | States | Notes |
| --- | --- | --- | --- |
| `.btn` + `.btn-primary` / `.btn-ghost` | primary (gold gradient), ghost (outline) | hover lifts 2px; primary shifts gradient | Min height ≈ 44px |
| `.chip` | static or toggle (`peer-checked`) | hover gold; focus-visible ring | Used for tags, filters, focus areas |
| `.card` | default | hover: gold border + glow | Content cards |
| `.glass` | n/a | n/a | Frosted surface (blur 18px) for forms, header, mobile bar |
| `.field` | input, select, textarea | focus gold border; placeholder 5.2:1 | Labels always visible above field |
| `MediaFrame` / `MediaVideo` | `src`, `srcSet`, `width`, `height`, `maxHeight` | `onError` fallback upstream | Never crops: `object-contain` over blurred copy |
| `ProjectVisual` | image or typographic placeholder | falls back if screenshot fails | Screenshots from live URL via thum.io |
| `ProjectCard` / `ProjectGrid` | filters: All / Shopify / WordPress / Custom / eCommerce | `aria-pressed`, empty state | 3D tilt on fine pointers only |
| `SectionHeading` | `eyebrow`, `title`, `text` | n/a | Uses `.h2` |
| `Reveal`, `TiltCard`, `Sparkles` | n/a | reduced-motion safe | Decorative only |
| `Booking` | built-in calendar or embed (`NEXT_PUBLIC_BOOKING_URL`) | slot selected, sending, sent | Times converted to visitor time zone |
| `AuditForm`, `ContactForm` | n/a | idle / sending / sent / mailto fallback | Honeypot field, live status region |
| `MobileCta` | n/a | n/a | Sticky quick actions, safe-area aware |

## 3. Accessibility rules
- Text contrast ≥ 4.5:1 (checked for every token pair above).
- Visible `:focus-visible` outline on every interactive element; skip link present.
- Links opening a new tab announce it (`sr-only` text).
- Decorative elements (`Sparkles`, orbs, blurred backing images) are `aria-hidden`.
- Dialogs: `role="dialog"`, `aria-modal`, focus on the close button.

## 4. Do and don't
| Do | Don't |
| --- | --- |
| Use `.wrap`, `.section-y`, `.band` for every section | Re-type `max-w-7xl px-4 py-20 md:py-32` |
| Use `.h2` for section titles | Pick one-off heading sizes |
| Use theme tokens (`text-mute`, `bg-panel`, `border-line`) | Hard-code hex values in components |
| Show media with `MediaFrame` | Use `object-cover` on photos or screenshots |
| Put project data in `data/*.js` | Hard-code projects in components |

## 5. Audit summary (this pass)
| Area | Before | After |
| --- | --- | --- |
| Section padding | 4 different values (`py-32/36/40`, `pb-40`) | 1 (`.section-y` / `.section-b`) |
| Container wrapper | 15 hand-written copies | `.wrap` |
| Section title styles | 4 separate definitions | `.h2` / `.h2-xl` |
| Text below 12px | 2 instances | 0 |
| Hard-coded colours in components | 0 (theme tokens only) | 0 |
| Remaining intentional exceptions | Hero headline size, `ProjectVisual` watermark size, `themeColor` meta | documented above |
