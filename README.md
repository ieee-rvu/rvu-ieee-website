# RVU-IEEE Website

This repository contains the code for the RVU-IEEE student branch website.


   

   
   

## Structure

Each page is a folder with its own `index.html` and `images/`, so `events/index.html` is served at `/events/`.
Links and assets use root paths (`/events/`, `/output.css`), so preview with a local server, not by opening the file.

## Making changes

- **Styles:** never edit `output.css` by hand, it is generated from `styles.css` and the classes used in the HTML.
  1. Install [Node.js](https://nodejs.org) 22 or newer, then run `npm install` once in this folder.
  2. While editing, keep `npm run dev` running. It rebuilds `output.css` on every save.
  3. Before committing, run `npm run build` and commit `output.css` with your changes.
- **Images:** use WebP, at most 1200px wide, with `loading="lazy"`.
- **Theme:** colours, fonts and shared components live in `styles.css` (Tailwind 4 and daisyUI 5). There is a dark theme (`ieee`) and a light one (`ieee-light`), so use the theme names (`bg-base-200`, `text-accent`), not raw colours. Use `primary` for gold fills and `accent` for gold text.
- **Icons:** write `<span class="icon">event</span>` with any Material Symbols name. The font only contains the icons in use, so add new names to the `icon_names=` list in the page's font link, in alphabetical order. Use `icon-instagram` and `icon-linkedin` for the brand logos.
- **Menu and footer:** these are repeated in every page, so change them everywhere.
- **New page:** add its folder to the `@source` list at the top of `styles.css`, or its classes will be missing from `output.css`. Then add its URL to `sitemap.xml`.

GitHub Pages publishes `main`. The `Check site` workflow fails if `output.css` is out of date or an image is over 500 KB.
