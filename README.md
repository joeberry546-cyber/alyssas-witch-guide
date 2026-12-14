# Alyssa's Guide to Witchcraft

My personal reference site: a set of plain HTML, CSS, and JavaScript pages covering the wheel of the year, astrology, tarot, correspondences, deities, and the traditions I've studied. There's no build step and no server. Open `index.html` in a browser and everything works.

## Layout

```
index.html              Home page: the table of contents, and the theme picker at the bottom
*.html                  Top-level pages (wheel, astrology, tarot, herbs, and so on)
deities/
  primary.html          Hub: Athena, Brigid, Freya
  pantheons.html        Hub: Greek and Roman, Norse, Celtic, Other Pantheons
  athena.html, ...      The individual deity pages
traditions/
  index.html            Hub: every tradition page
  wicca.html, ...       The individual tradition pages
shared/
  nav.js                Header, Home and Back buttons, side menu, link helper
  styles.css            All colors (the two themes) and shared styles
  traditions.js/.css    Tradition page helpers
  *-data.js             Content data used by the pages
assets/                 Images, icons and the favicon
```

## Viewing it

Open `index.html` in any modern browser.

## Adding a page

1. Copy an existing page of the same kind (a top-level page, or one in `deities/` or `traditions/`) and change the content.
2. Fix the paths: pages inside a folder point to `../shared/` and `../assets/`.
3. Add a card for it to the right hub page, or to `index.html` if it's top-level.
4. For a page inside a hub, add it to the matching entry in `PARENT` in `shared/nav.js`, so its Back button goes to the right hub.
5. For a top-level page that should appear in the side menu, add it to the `PAGES` list in `shared/nav.js`.

## Themes

There are two themes: Herbarium (the default, light) and Dark academia. The choice is set with the picker at the bottom of the home page and saved on each device. The colors for both live in `shared/styles.css`, as variables. Page-specific colors should use those variables, so both themes work.
