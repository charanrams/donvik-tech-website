# Project Memory

## 1. Project Snapshot
Static site (plain HTML/CSS/JS, no build) for Donvik Tech (OPC) Private Limited. Open index.html directly or serve the folder.

## 2. Architecture
- Pages: index, about, services, portfolio, contact, privacy, terms (.html). Legal pages are templates (India DPDP Act 2023) — need lawyer review; footer links them.
- css/style.css — all styles + tokens; js/main.js — injects shared header/footer (`#header`/`#footer` placeholders, `body[data-page]` sets active nav), reveal-on-scroll, counters, starfield canvas (`#stars`), portfolio filter, contact form validation (no backend).
- assets/logo.png — brand logo

## 3. Design System
Palette from logo: bg #050a1a, surface #0e1b3d, line #1c2c58, blue #1f6bff, cyan #4cc4ff, silver #d6deea, muted #9aaccc. Fonts: Sora (display), Manrope (body), JetBrains Mono (code only). Ease cubic-bezier(.16,1,.3,1). Neutral shadows, no coloured glows. Icons sit in flow (no tile containers). No auto-scrolling marquee (static tech row). Colours via tokens incl. --danger, --blue-hover, --code-*.

## 7. Known Issues
- Contact phone/email/address are placeholders; form is not wired to a backend.
- All stats, case-study clients and result numbers are ILLUSTRATIVE placeholders, not verified Donvik data; replace before launch. Testimonials removed (avoid fabricated reviews).
- Photos: Unsplash (free licence), saved in assets/img. Scrollbars hidden site-wide (scrolling still works).

## 12. Last Updated
2026-12-07
