![AQIRO](./banner.png)

# AQIRO Web

Official landing page for **AQIRO** — *Your desktop. One search away.*

> **Built for [NobinSijo7T/aqiro](https://github.com/NobinSijo7T/aqiro):**
> A lightweight Rust-powered desktop search launcher. Find apps, files and web results, with local PDF/image OCR and intelligent semantic search. Fast, private and customizable for Windows and Linux.

## Overview

- **Framework:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Interactive Experience:** WebGL backdrop (`three.min.js`) with subtle Japanese Seigaiha wave geometry, AQIRO Editorial dark palette (`#1E1E1E`, `#2C2B29`, `#FBF9F3`, `#B0AAA0`, `#CE5E3E`), and `Instrument Serif`, `Archivo`, and `IBM Plex Mono` typography (see [DESIGN.md](./DESIGN.md))
- **OS-Aware Downloads:** Reads release metadata and installer URLs dynamically from [public/links.json](./public/links.json), detecting Windows (direct installer) and Linux (DEB / RPM package selection)
- **Product Media:** Real AQIRO application screenshots (`assets/showcase/`) and product demo (`assets/demo.mp4`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Variables

Set `NEXT_PUBLIC_SITE_URL` in your deployment environment to configure canonical, Open Graph, and sitemap URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Scripts

```bash
npm run typecheck   # TypeScript type checking
npm run lint        # ESLint
npm run build       # Production build
npm run start       # Serve production build
```

## Links

- **Desktop App Repository:** [github.com/NobinSijo7T/aqiro](https://github.com/NobinSijo7T/aqiro)
- **Releases:** [github.com/NobinSijo7T/aqiro/releases](https://github.com/NobinSijo7T/aqiro/releases)
- **Support:** [Buy me a coffee](https://buymeacoffee.com/nobinsijo3m)

## License

MIT License, subject to third-party component licenses.
