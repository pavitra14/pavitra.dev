---
name: pavitra.dev
description: An editorial personal site and blog on warm paper and ink, with one vermilion accent.
colors:
  paper: '#f6f2e9'
  surface: '#fbf9f3'
  ink: '#1b1812'
  muted: '#625b4e'
  rule: '#dcd5c4'
  accent: '#b23a17'
  accent-ink: '#fbf9f3'
  code-bg: '#1c1a16'
  code-ink: '#ece6d6'
  code-inline-bg: '#ebe5d5'
  paper-dark: '#15130f'
  surface-dark: '#1c1a15'
  ink-dark: '#ece6d6'
  muted-dark: '#a89f8c'
  rule-dark: '#2f2b23'
  accent-dark: '#f0875c'
  accent-ink-dark: '#15130f'
  code-bg-dark: '#0f0d0a'
  code-inline-bg-dark: '#26231c'
typography:
  display:
    fontFamily: "Newsreader, 'Iowan Old Style', Georgia, serif"
    fontSize: '4.5rem'
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: '-0.025em'
  headline:
    fontFamily: "Newsreader, 'Iowan Old Style', Georgia, serif"
    fontSize: '2.25rem'
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: '-0.025em'
  title:
    fontFamily: "Newsreader, 'Iowan Old Style', Georgia, serif"
    fontSize: '1.875rem'
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: '-0.025em'
  prose:
    fontFamily: "Newsreader, 'Iowan Old Style', Georgia, serif"
    fontSize: '1.1875rem'
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.43
rounded:
  sm: '4px'
  md: '8px'
  lg: '12px'
  full: '9999px'
spacing:
  xs: '8px'
  sm: '16px'
  md: '24px'
  lg: '40px'
  xl: '96px'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.full}'
    padding: '12px 20px'
    typography: '{typography.label}'
  button-primary-hover:
    backgroundColor: '{colors.ink}'
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.lg}'
    padding: '24px'
  search-input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.full}'
    padding: '10px 16px'
  post-row:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    padding: '32px 0'
---

# Design System: pavitra.dev

## Overview

**Creative North Star: "The Printed Page"**

A personal site that behaves like a well-set magazine column. Warm paper, dark ink, one vermilion accent, and a serif that does most of the talking. Reading is the main job, so the page stays quiet: no decoration layers, no motion that isn't a response to the pointer. The Apps page is the one place the site sells, and it does so with real screenshots and plain facts rather than ornament.

Density is generous. Sections are separated by space and hairline rules, not boxes. Headings are large and tight; supporting text is muted and short. The site is confessional and honest in tone, and the design never overclaims either: no invented metrics, no badges.

Rejected on purpose: gradient headings, glow and glassmorphism cards, animated background blobs, tilted grids, 3D tilt, uppercase tracked labels, emoji as icons, tilted or floating decoration of any kind.

**Key Characteristics:**

- Serif display and prose (Newsreader), clean sans for UI and labels (Hanken Grotesk)
- Warm neutrals with a single accent used sparingly
- Hairline rules and space instead of nested boxes
- Real product screenshots as the only imagery
- Light and dark themes defined by the same token names

## Colors

A restrained palette: tinted neutrals do the work, the accent appears only on interaction and emphasis. Token names are identical across themes; dark values swap in under `:root[data-theme='dark']`.

### Primary

- **Vermilion Ink** (#b23a17 light, #f0875c dark): The only accent. Used for hover on titles and tags, the active tag filter, selected text background, focus rings, and the table-of-contents marker. Never as a fill for large areas.

### Neutral

- **Warm Paper** (#f6f2e9 light, #15130f dark): Page background.
- **Cream Surface** (#fbf9f3 light, #1c1a15 dark): Cards and form fields, one step off the page.
- **Printer's Ink** (#1b1812 light, #ece6d6 dark): Headings, body text, and the fill of primary buttons.
- **Faded Ink** (#625b4e light, #a89f8c dark): Secondary text, dates, labels, nav at rest.
- **Hairline** (#dcd5c4 light, #2f2b23 dark): Rules, card borders, dividers.
- **Code Well** (#1c1a16 light, #0f0d0a dark): Code block background, always dark. Inline code sits on a pale tint (#ebe5d5 / #26231c).

### Named Rules

**The One Voice Rule.** The accent covers well under 5% of any screen. If something needs emphasis and isn't interactive, use weight or size.

**The Tinted Neutral Rule.** No pure black or white. Every neutral leans warm; the page is never #fff.

## Typography

**Display Font:** Newsreader (with Iowan Old Style, Georgia, serif)
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui, sans-serif)
**Code Font:** the system monospace stack (ui-monospace, SF Mono, Menlo), never loaded from the network

**Character:** A bookish serif for anything read at length, paired with a plain grotesque for the interface. Both load as variable fonts, so there is no weight list to maintain.

### Hierarchy

- **Display** (500, 3rem to 4.5rem, 1.05): Page titles and the home headline. Balanced wrapping, tracking -0.025em.
- **Headline** (500, 1.875rem to 2.25rem): Section headings on the home page.
- **Title** (500, 1.5rem to 1.875rem, 1.3): Post titles in lists, card names, 404 and tag rows.
- **Prose** (400, 1.1875rem, 1.7): Blog posts, in Newsreader, capped at 68ch. Post h2 is 1.875rem, h3 1.5rem.
- **Body** (400, 1rem, 1.625): UI text and descriptions in Hanken Grotesk, muted unless it is the main message.
- **Code** (500 inline at 0.85em, 0.875rem in blocks, 1.6): Inline code and code blocks inside posts only.
- **Label** (400, 0.875rem): Dates, tags, nav, metadata. Sentence case, untracked, muted.

### Named Rules

**The Sentence-Case Rule.** No uppercase, no letter-spacing, no small caps on labels. A label is the body face, one size down.

**The One Italic Rule.** Italics belong to prose emphasis. Never one italic word inside a heading.

## Layout

A single centered column, max width 64rem (`max-w-5xl`), with 1.25rem gutters on phones and 2rem from the `sm` breakpoint. Blog posts use a 12-column grid at `lg`: prose on 8 columns, a sticky table of contents on the right. List rows use the same grid: date on 3 columns, content on 9.

Rhythm is vertical and generous: 6rem to 8rem between home sections (`mt-24` to `mt-32`), 2.5rem between stacked cards, 2rem to 2.5rem inside list rows. The header is a single hairline-underlined row; the footer is a single hairline-topped row.

Responsive: everything collapses to one column below `md`. Navigation becomes a disclosure panel below `sm`, with 44px touch targets. Nothing may scroll sideways; `html` and `body` use `overflow-x: clip`.

## Elevation & Depth

Flat. Depth comes from tone (paper, then surface) and hairline borders, never from shadows or blur. Linked cards respond to the pointer by lifting 2px and darkening their border; nothing else moves.

### Named Rules

**The Flat-By-Default Rule.** No box-shadow anywhere. If a surface needs separation, give it the surface tone and a hairline.

## Shapes

Soft but not bubbly. Cards use 12px corners, screenshots 8px, inline code 4px. Anything you press (buttons, search field, theme toggle) is a full pill. Avatar is a circle with a hairline ring. Cards are never nested inside cards.

## Components

### Buttons

- **Shape:** Full pill (9999px).
- **Primary:** Ink fill, paper text, 12px by 20px, 14px label, optional trailing arrow icon.
- **Hover / Focus:** Hover drops opacity to 85%; press nudges 1px down. Focus shows a 2px accent outline offset 3px.
- **Text link action:** Ink text with a hairline underline that draws left to right in 220ms on hover.

### Cards / Containers

- **Corner Style:** 12px.
- **Background:** Cream Surface on Warm Paper, with a 1px Hairline border.
- **Shadow Strategy:** None; see Elevation.
- **Internal Padding:** 24px (home cards), 40px (app cards on desktop).
- **Linked cards:** Lift 2px and the border goes to ink on hover.

### Inputs / Fields

- **Style:** Full pill, Cream Surface, 1px Hairline border, 14px text, muted placeholder.
- **Focus:** Border goes to ink and the accent ring appears.

### Navigation

- **Style:** Wordmark in Newsreader 20px at left; links in 15px Hanken, muted at rest, ink when active, with the draw-in underline on hover.
- **Mobile:** A 44px menu button opens a panel of 30px serif links separated by hairlines. Escape closes it.

### App card

The signature component. A 12-column card: left 5 columns carry number and platform, name at 3rem to 3.75rem, a tagline, an overview paragraph, a status and price definition list, three highlights marked by a short accent rule, a filled primary action and quieter text links. The right 7 columns hold two real screenshots on the paper tone.

### Post row

Date in the left 3 columns, serif title, two to three lines of muted summary, then tags. Rows are divided by hairlines; the title turns accent on hover.

## Do's and Don'ts

### Do:

- **Do** use only the tokens above; every color and font goes through a CSS variable declared on `:root`.
- **Do** keep the accent for interaction and focus (#b23a17 light, #f0875c dark).
- **Do** show real screenshots for the apps, and state only facts that appear in the blog posts.
- **Do** keep labels in sentence case, 14px, muted.
- **Do** animate only `transform`, `opacity`, `background-size` and color, in 150ms to 220ms, and respect `prefers-reduced-motion`.
- **Do** give every control a visible `:focus-visible` ring and a 44px minimum touch target.

### Don't:

- **Don't** add gradients, glows, blur, glassmorphism, background blobs or tilted decoration.
- **Don't** use `transition: all`, or animate width, height, top or left.
- **Don't** put a card inside a card, or use box-shadow.
- **Don't** use uppercase, tracked labels, middle-dot meta strings, or emoji as icons.
- **Don't** invent metrics, reviews, logos or download counts for the apps.
- **Don't** use pure #000 or #fff for surfaces or text.
