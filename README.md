# Vestra — Financial Universe v2.0

A fully redesigned, state-of-the-art fintech app with dark/light theme support, full responsiveness across mobile, tablet and desktop.

## What's New (v2.0 Redesign)
- **Design system overhaul** — DM Sans font, refined spacing, premium card surfaces
- **Responsive layout** — sticky sidebar on desktop ≥768px, bottom nav on mobile
- **All-in-one single file** — `src/App.jsx` contains the full app (no fragmented imports to manage)
- **Improved theme** — deeper dark mode, cleaner light mode, consistent accent system
- **Wallet modal** — slide-up sheet with portfolio overview, fund, and trade history tabs
- **Live sparklines** — animated price charts on every asset
- **Tap-to-earn** — particle burst animations on VST coin tapping
- **Trade panels** — inline buy/sell panels with live cost calculations

## Getting Started

```bash
npm install
npm start
```

Then open http://localhost:3000

## Build for Production

```bash
npm run build
```

## File Structure

```
src/
  App.jsx      ← Entire app (auth, nav, sections, modals)
  index.js     ← Entry point
public/
  index.html   ← HTML shell
```

## Sections
- **Vestra** — Tap-to-earn VST coins + social challenges
- **Invest** — Stock market grid with live sparklines & trade panel
- **Forex** — Currency pairs with leverage trading (1×–100×)
- **Crypto** — Crypto markets with Vestra coin banner

## Notes
- Uses mock prices that fluctuate every 2.5s (simulated live data)
- Demo auth — any email/password combination works
- Starting balance: $1,000 USD
