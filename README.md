# mosesmakaka.github.io

Personal portfolio of Moses Makaka — a digital problem solver working across software, data, systems, practical technology and business.

Live site: https://mosesmakaka.github.io/

## Primary-agent handoff

The redesign is owned by one primary agent. Before making changes, read:

1. [AGENTS.md](AGENTS.md) — mandatory execution instructions and quality bar.
2. [docs/PORTFOLIO-BRIEF.md](docs/PORTFOLIO-BRIEF.md) — positioning, audiences, evidence, factual boundaries and design goals.

Do not treat this repository as a blank starter. Audit the current site, preserve useful work, and explain what should change before replacing it.

## Current architecture

This is a static GitHub Pages website with no framework, build step or package manager.

```
index.html                         homepage
about/index.html                   about and working approach
work/index.html                    project index
work/trading-dashboard.html        TradingDashboard case study
work/central-intelligence.html     Central Intelligence case study
work/hackintosh.html               archived Lenovo/OpenCore case study
work/optiplex-macos.html            OptiPlex 3050 macOS workstation case study
work/technical-support.html         technical support and AV experience case study
lab/index.html                     interactive browser demonstrations
journal/index.html                 notes index
journal/*.html                     individual notes
css/style.css                      shared design tokens, components and responsive styles
js/script.js                       theme, navigation and shared page interactions
js/lab.js                          laboratory demonstrations
images/                            optimised site, social and project imagery
404.html                           custom not-found page
hackintosh.html                    legacy URL redirect
sitemap.xml                        canonical route index
robots.txt                         crawler rules
.nojekyll                          disables Jekyll processing
```

## Editing principles

- Inspect every route and the live site before redesigning.
- Shared design tokens are near the top of `css/style.css`.
- Pages are hand-authored HTML and share header/footer conventions.
- Use root-relative asset paths (for example `/css/style.css`) so deep routes and the 404 page resolve correctly.
- Keep content readable without JavaScript. The Lab is the main JavaScript-dependent experience.
- Preserve accessible semantics, visible focus, keyboard support, reduced-motion behaviour and both colour themes.
- Keep project status honest: live, in development, experimental or archived.
- Do not access or disclose the owner's private TradingDashboard Engineering repository.
- Update canonical metadata, sitemap and route references when routes change.

## Local review checklist

At minimum, inspect desktop and mobile layouts, both themes, keyboard navigation, reduced motion, all internal routes, image loading, browser console and 404 behaviour. Do not report a check as passed unless it was actually run.
