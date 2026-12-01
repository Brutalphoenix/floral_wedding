# floral_wedding

A romantic, responsive **Floral Garden Wedding – The Blooming Invitation** website built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Signature Blooming Intro**: Interactive rosebud that unfurls petal-by-petal on tap/click to reveal the couple's names and wedding date, with falling petals and a **Skip Intro** option.
- **Section-by-Section Botanical Design**: Custom pastel gradients, cotton-rag paper texture, transparent watercolor floral arrangements, and gentle falling flowers & petals across every section.
- **Complete Wedding Content**: Hero, Couple Story, 5-Event Interactive Timeline (with day filters & `.ics` calendar export), Live Countdown to **14 March 2027**, Gallery with Lightbox, Venue & Travel Guide with Google Maps link, and frontend-only **WhatsApp RSVP**.
- **Centralized Configuration**: Update names, dates, events, venue, images, Google Maps URL, and the WhatsApp RSVP number in `src/config/weddingConfig.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

This repository includes `vercel.json` configured for Vite (`dist/` output directory and SPA fallback rewrite). Connect the GitHub repository in Vercel and deploy directly with zero extra configuration.
