# Arslan Riaz · Portfolio

Personal portfolio of **Muhammad Arslan Riaz**, Senior Flutter Developer and Flutter Team Lead.

> I turn ideas into beautifully crafted, production-ready applications that people can actually use.

## Stack

- [Astro](https://astro.build) (static output, zero JS by default) + TypeScript
- Tailwind CSS v4 for tokens and utilities, scoped CSS per component
- GSAP + ScrollTrigger and Lenis for motion and smooth scrolling
- A tiny hand-written WebGL shader for the hero backdrop (no 3D library)
- CSS-3D phone whose screens are live HTML, so they stay crisp at any size
- Self-hosted variable fonts: Bricolage Grotesque, Instrument Sans, Instrument Serif, JetBrains Mono

## Editing content

All copy lives in [`src/data/site.ts`](src/data/site.ts): profile, stats, featured case studies,
the app index, career history and the stack diagram. Facts come from the résumé, or from a
project's own source code and store listing where a comment in the file says so.
Fields marked `TODO(arslan)` are waiting on real data (for example the public résumé link).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run check    # type-check
```

## Deploy

Live at https://arslanriaz038.github.io. `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
In the repository settings, set **Pages → Source** to **GitHub Actions**.
The workflow sets the base path automatically: `/` for a `<user>.github.io` repository and
`/<repo>/` otherwise.

## Accessibility and performance

- Respects `prefers-reduced-motion`: smooth scroll, parallax, cursor and WebGL are turned off.
- Content is server-rendered HTML; if scripts fail, nothing stays hidden.
- WebGL loads after first paint, pauses off-screen, and is skipped with Save-Data.
- SEO: per-page titles and descriptions, Open Graph image, JSON-LD `Person`, sitemap, robots.txt.

## License

MIT, see [LICENSE.md](LICENSE.md).
