# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

- **Package manager:** `pnpm` (mandatory)
- **Framework:** React (functional components, hooks)
- **Language:** JavaScript puro (`.jsx` / `.js`), **without TypeScript** (the existing Vite + React + TS starter in `develop` will be cleaned/migrated to pure JS during the technical setup task, without re-initializing Vite)
- **Bundler / Dev server:** Vite
- **Styling:** Pure CSS (CSS custom properties, modern layout with Grid/Flexbox, container/media queries). **No Tailwind CSS, Bootstrap, or CSS frameworks**
- **Architecture:** Static landing page with local content and direct contact links (no backend, no database, no CMS)

## Users

- **Primary:** Couples planning luxury and upper-mid-tier weddings (including destination weddings) in **Cartagena de Indias** (primary market) and **Barranquilla** (secondary market), Colombia.
- **Secondary:** Wedding planners, event organizers, luxury hotels, and exclusive venues seeking live violin and vocal music for celebrations.
- **User job:** Discover Laura Novoa Music's artistic proposal, evaluate musical formations for key wedding moments, and initiate a direct, effortless quote/availability conversation via WhatsApp in their preferred language (Spanish or English).

## Product Purpose

Position **Laura Novoa Music** as a premier, bespoke live music experience for weddings and special events—moving beyond listing instruments to communicating emotional atmosphere, elegance, and artistic accompaniment—with **WhatsApp inquiry/quote conversion** as the primary business goal.

## Positioning

Bespoke, artist-centered live wedding music led by Laura Novoa (violinist and singer) for luxury celebrations in Cartagena de Indias and Barranquilla, offering five curated musical formations (*Violín solo*, *Violín y voz*, *Violín, piano y voz*, *Violín y chelo*, *Violín y piano*) tailored to classic wedding moments.

## Operating Context

- **Primary conversion channel:** WhatsApp (`+57 300 690 4590`, official `https://wa.me/573006904590?text=...` URL-encoded links) with language-aware prefilled messages and a discreet mobile floating CTA.
- **Secondary contact & social channels:**
  - Email: `reservas@lauranovoamusic.com`
  - Instagram: `https://www.instagram.com/lauranovoamusic/`
  - Facebook: `https://www.facebook.com/p/Laura-Novoa-Violinista-100082767642595/`
- **Bilingual experience:** Instant client-side language toggle (**ES / EN**, defaulting to Spanish) updating UI copy, WhatsApp prefilled text, `<html lang>`, and document metadata.

## Capabilities and Constraints

- **Confirmed scope:**
  - Bilingual landing page (Spanish / English) with persistent or accessible language switcher.
  - Sections: Hero, Artistic Trajectory (biography), Wedding Moments (Ceremony, Cocktail, Reception/Dinner, First Dance), Five Musical Formations (Services), Audiovisual Gallery (prepared media slots), Testimonials (prepared structured slots), Final WhatsApp CTA, and Footer.
- **Hard constraints:**
  - Never invent prices, packages, performance durations, reviews, client names, statistics, credentials, or unconfirmed venues.
  - Never substitute real artist photography with AI-generated imagery without explicit approval.
  - Real photography and video assets will be supplied later; initial build must provide well-proportioned, editorial-grade media placeholders/containers ready for drop-in replacement.
  - No heavy auto-playing video with sound.

## Brand Commitments

- **Visual direction:** Feminine, slender, romantic, and glamorous luxury editorial design in golden tones—predominantly luminous **pearl ivory, warm cream, and soft champagne-sand** surfaces, using **warm soft espresso** (never harsh corporate black) for atmospheric depth in the Full-Bleed Hero and Footer; luminous champagne gold as protagonist in buttons, 1px hairlines, soft arches/curves, and slender light-weight serif display typography (300/400 + italics).
- **Voice & tone:** Exclusive, sophisticated, warm, and formal in both Spanish and English.

## Evidence on Hand

- **Confirmed brand & contact data:** Brand name (`Laura Novoa Music`), geographic focus (`Cartagena de Indias`, `Barranquilla`), 5 musical formations, WhatsApp (`3006904590`), email (`reservas@lauranovoamusic.com`), Instagram, and Facebook URLs.
- **Pending real assets (do not fabricate):** Real photography/video files of Laura Novoa, verified client/planner testimonials, and verified venue collaborations. Existing starter assets in `src/assets/` (`hero.png`, `react.svg`, `vite.svg`) are Vite template placeholders to be removed during cleanup.

## Product Principles

1. **Authenticity over fabrication:** Every claim, testimonial, and media slot remains honest; pending assets use clean editorial containers rather than invented proof.
2. **Emotional resonance before instrumentation:** Frame every formation around the wedding moment and atmosphere it creates.
3. **Frictionless bilingual conversion:** Couples—local or international destination-wedding clients—can switch ES/EN and reach WhatsApp in one tap from any key viewport.
4. **Editorial restraint:** Champagne gold and generous whitespace convey luxury; avoid generic wedding templates, loud gradients, or cluttered UI.

## Accessibility & Inclusion

- Target **WCAG 2.1/2.2 Level AA** contrast (`>= 4.5:1` normal text, `>= 3:1` large text and UI boundaries/icons).
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>`, sequential headings, skip link, dynamic `<html lang>`, keyboard focus indicators (`:focus-visible`), `>= 24x24px` (44px on coarse pointers) touch targets, and `prefers-reduced-motion` / `forced-colors` support.
