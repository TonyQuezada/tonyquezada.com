# Portfolio

Personal portfolio of Tony Quezada, live at [tonyquezada.com](https://tonyquezada.com).

A single page built with [Astro](https://astro.build), TypeScript and [Tailwind CSS](https://tailwindcss.com). Everything is rendered to HTML at build time; the only client-side JavaScript keeps the footer year current.

## Commands

| Command           | Action                                                                      |
| ----------------- | --------------------------------------------------------------------------- |
| `npm install`     | Install dependencies                                                        |
| `npm run dev`     | Start the dev server at `http://localhost:4321` (also exposed on the LAN)   |
| `npm run build`   | Type-check, then build the site to `dist/`                                  |
| `npm run preview` | Serve the last build locally                                                |
| `npm run lint`    | Run ESLint on `.astro`, `.ts` and `.js` files                               |

## Structure

```text
public/                    Copied as-is to the site root
├── app-ads.txt            AdMob seller file for Metro Experto
├── favicon.*, apple-touch-icon.png   Site icons
├── metro-experto/         Privacy policy for Metro Experto
├── og-image.png           Image for link previews (LinkedIn, WhatsApp, etc.)
└── robots.txt
src/
├── assets/                Project images, optimized at build time
├── components/            One component per section; its content is at the top of the file
├── layouts/               HTML document shell and <head>
├── pages/index.astro      The page itself
└── styles/global.css      Tailwind, fonts and colors
```

`dist/` can be served by any web server. Unknown paths should fall back to `/index.html`.
