# Corrugated Box Manufacturer Website (Vite + React)

A responsive single-page website for a corrugated packaging business in Chennai. Includes mobile navigation, product cards, FAQs, a quote enquiry form, and CSS box illustration.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the URL printed by Vite (normally http://localhost:5173).
4. Run `npm run build` for production output in `dist/`.

## Before publishing

- Edit `src/site.js` to set the real company name, email, phone, address and (optional) WhatsApp number. Provided business name is a **placeholder**, not a verified company.
- The enquiry form opens a pre-filled email when `site.email` is configured. Without an email it copies the enquiry details instead. It does not send or store submissions on a server.
- Check service claims, available box types, privacy requirements and branding with the business owner.

## Why Vite?

The supplied files disagreed: `index 1.html` referenced `/src/main.jsx` and `vite.config.js` used Vite, while `package 1.json` and `README.md` referenced Next.js. This implementation takes the existing Vite entry point as the intended direction and supplies a consistent Vite project.

## Upgraded visuals and sections

- Four locally bundled, optimized AI-generated photorealistic images: hero boxes, factory concept, corrugated material close-up and dispatch warehouse concept. These depict **concepts**, not verified photos of a specific company or factory. Replace with actual business photography if claiming they represent your premises.
- Added material education, application examples, shipping showcase, responsive image-led design, scroll reveal, hover and floating animations. Motion respects reduced-motion preference.
- **Visual in this file was generated with Microsoft Copilot.**

## Favicon

The supplied box icon (`dropbox.png`) is included as `public/favicon.ico` and `public/favicon.png` and linked from `index.html`.

## Header and footer logo

The supplied `52383-200.png` has been added as `public/logo.png`. Both header and footer use this image. Replace `public/logo.png` to change the site logo. The favicon remains the previously supplied icon.

## Footer configuration

The expanded footer includes company description, navigation, box types, address, phone, email, an enquiry CTA and optional WhatsApp, Instagram, LinkedIn, map and opening hours. The brand/phone/email values were not supplied and are not fabricated: edit `src/site.js` to enter your real details. Missing phone and email appear as clear setup placeholders until configured.

## Product photography, prices and discounts

The 4 product cards use optimized AI-generated realistic concept images of 3-ply, 5-ply, 7-ply and die-cut boxes (actual sold products may differ). **Visual in this file was generated with Microsoft Copilot.**

**Important:** No actual selling prices, previous prices or discounts were supplied, so we did not invent any. The cards display **Price on request** until authorized prices are entered.

Edit `src/pricing.js` for each product:

- `price`: verified selling price per box in INR, e.g. replace `null` with your current approved price.
- `compareAt`: verified prior/list price in INR, or leave `null` if none. When higher than selling price, the card automatically shows the correct percentage OFF and strikethrough reference price.
- `discountInfo`: only enter real bulk-pricing conditions or offers.

Check tax inclusion, minimum-order quantities, measurements, offer terms and expiry dates with the business before publishing.

## Card animations

Product cards now stagger into view as the section scrolls on-screen, then lift subtly on hover with photo zoom, light sweep, price badge entrance and a moving CTA arrow. Application cards also lift on hover. The animations pause when reduced-motion accessibility settings are enabled.

## Subtle page-load motion

Header fades down slightly while hero heading, supporting text, buttons and visual reveal in a short stagger. No spinner or artificial load time, and the animations are disabled for visitors who prefer reduced motion.

## New materials section layout

Replaced the original two-column material explainer with an immersive dark-green photo hero, bold typographic headline and three distinct informational cards about fit, board construction and finishing. Keeps existing image, links and section navigation; includes responsive layout and reduced-motion support.

## Distinctive section redesign

- **03 Materials**: full-bleed macro photo followed by informative horizontal strips rather than cards.
- **04 Applications**: alternating editorial photo stories with new AI-generated ecommerce, grocery logistics and industrial packing concept images.
- **05 Dispatch**: cinematic full-image dark overlay with oversized headline and bottom CTA.
- **06 Process**: warm-cream three-stage timeline with prominent numbers and progress markers.
- **07 FAQ**: sage-green magazine-style numbered accordion with large decorative question mark.

These are illustrative AI visuals, not photographs of actual business projects. **Visual in this file was generated with Microsoft Copilot.**

## Colours and backgrounds

All section backgrounds and colours are in `src/theme.css`. Change the values under `:root` (for example `--ink`, `--marigold`, `--kraft`) to recolour the site. Layout stays in `src/styles.css`.
