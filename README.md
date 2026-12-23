# RVU-IEEE Website

The website of the IEEE Student Branch of RV University, live at [ieee-rvu.org.in](https://ieee-rvu.org.in).
It is plain HTML, styled with Tailwind CSS 4 and daisyUI 5, and hosted on GitHub Pages.

## Getting started

You need [Node.js](https://nodejs.org) 22 or newer, and Python (or any other local web server) for the preview.

```sh
npm install                 # once
npm run dev                 # rebuilds output.css on every save
python -m http.server 8000  # in a second terminal, then open http://localhost:8000
```

Links and assets use root paths (`/events/`, `/output.css`), so opening an HTML file directly does not work.

## Structure

Each page is a folder with its own `index.html` and `images/`, so `events/index.html` is served at `/events/`.

| Path | What it is |
| --- | --- |
| `index.html` | Homepage |
| `about/`, `events/`, `workshops/`, `execom/`, `joinus/`, `societies/` | Main pages |
| `vikasya/`, `ICSFCT'26/`, `RAISQE'26/` | Event and conference sites with their own styling |
| `styles.css` | Themes, fonts and shared components. Edit this one |
| `output.css` | Generated from `styles.css`. Never edit it by hand |
| `site.js` | Theme switch, tabs and photo slides |
| `space-animation.js` | Moving stars behind the page titles |
| `404.html` | Not found page, also redirects the old `.html` links |

## Making changes

- **Styles:** `output.css` only contains the classes used in the HTML, so run `npm run build` before committing and commit `output.css` with your changes.
- **Theme:** there is a dark theme (`ieee`) and a light one (`ieee-light`), so use the theme names (`bg-base-200`, `text-accent`), not raw colours. Use `primary` for gold fills and `accent` for gold text. Check your change in both themes.
- **Images:** use WebP, at most 1200px wide, with `loading="lazy"`.
- **Icons:** write `<span class="icon">event</span>` with any Material Symbols name. The font only contains the icons in use, so add new names to the `icon_names=` list in the page's font link, in alphabetical order. Use `icon-instagram` and `icon-linkedin` for the brand logos.
- **Menu and footer:** these are repeated in every page, so change them everywhere.
- **New page:** add its folder to the `@source` list at the top of `styles.css`, or its classes will be missing from `output.css`. Then add its URL to `sitemap.xml`.

## Publishing

Work on a branch and open a pull request. GitHub Pages publishes `main`, so merging puts the change live.
The `Check site` workflow fails if `output.css` is out of date or an image is over 500 KB.
