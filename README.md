# mosesmakaka.github.io

Personal site of Moses Makaka — a digital problem solver working across software, data and
practical technology. Static HTML, one stylesheet, two small scripts, deployed straight from
`main` with GitHub Pages.

Live: <https://mosesmakaka.github.io>

## Structure

```
index.html                 home — hero, context, selected work, lab preview, notes, contact
about/index.html           professional narrative and how I work
work/index.html            all projects with an honest status label
work/<slug>.html           case studies (trading-dashboard, central-intelligence, hackintosh)
lab/index.html             interactive demonstrations (simulated data, clearly labelled)
journal/index.html         notes index
journal/<slug>.html        individual notes
404.html                   custom not-found page (served by GitHub Pages for missing paths)
css/style.css              design system: tokens, layout, components, responsive rules
js/script.js               theme, mobile navigation, scroll reveals
js/lab.js                  chart component, boot-chain stepper, service map
images/                    screenshots (webp) and social preview
hackintosh.html            redirect stub for the old URL
```

## Editing

- Colours, type and spacing live as custom properties at the top of `css/style.css`.
- Pages are hand-written HTML sharing the same header and footer markup; assets are
  referenced from the site root (`/css/style.css`) so the 404 page works at any depth.
- Content is text-first and readable without JavaScript. Only the lab needs it.
- Add a note by creating a page in `journal/`, linking it from `journal/index.html` and
  adding the URL to `sitemap.xml`.

## Notes

- No frameworks, no build step, no package manager. `.nojekyll` disables Jekyll processing.
- Motion respects `prefers-reduced-motion`; content is never hidden behind an animation that
  has not run.
- All lab data is generated in the browser and labelled as simulated.
