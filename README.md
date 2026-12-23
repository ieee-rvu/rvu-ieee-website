# RVU-IEEE Website

This repository contains the code for the RVU-IEEE student branch website.


   

   
   

## Structure

Each page is a folder with its own `index.html` and `images/`, so `events/index.html` is served at `/events/`.
Links and assets use root paths (`/events/`, `/output.css`), so preview with a local server, not by opening the file.

## Making changes

- **Styles:** run `npm install` once, then `npm run dev` while editing. Run `npm run build` before committing `output.css`.
- **Images:** use WebP, at most 1200px wide, with `loading="lazy"`.
- **Icons:** the icon fonts only contain the icons in use. To add one, put its name in the `icon_names=` list of the page's font link, in alphabetical order.
- **New page:** add its URL to `sitemap.xml`.

GitHub Pages publishes `main`. The `Check site` workflow fails if `output.css` is out of date or an image is over 500 KB.
