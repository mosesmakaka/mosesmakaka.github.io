# Primary Agent Instructions

You are the sole production agent for this portfolio. You own the redesign from discovery through implementation, validation and deployment.

## Start here — mandatory reading order

1. Read this file completely.
2. Read [docs/PORTFOLIO-BRIEF.md](docs/PORTFOLIO-BRIEF.md).
3. Read [README.md](README.md) for the actual repository architecture.
4. Inspect the live site and every existing route before changing the visual system.
5. Inspect the current HTML, CSS and JavaScript rather than assuming the repository is a blank starter.

Do not begin by replacing the site with a generic template. First establish what is already good, what is weak, and what deserves to survive.

## Ownership and scope

- Repository: `mosesmakaka/mosesmakaka.github.io`
- Production site: https://mosesmakaka.github.io/
- GitHub Pages deployment currently serves `main`.
- You are the only active design/implementation agent. There is no parallel Antigravity workstream.
- Work on the branch explicitly assigned by the user. If none is supplied, use a clearly named feature branch and open a PR; do not silently overwrite production.
- Do not touch the user's private TradingDashboard Engineering repository.
- Do not expose private source code, credentials, algorithms, internal agent prompts, proprietary architecture or unpublished implementation details from other projects.

## Product objective

Build a distinctive, high-calibre personal portfolio that demonstrates the owner's actual ability to investigate problems, understand systems, build useful software, troubleshoot technology and connect technical work to practical outcomes.

The central professional identity is **Digital Problem Solver**.

The portfolio must demonstrate four dimensions through evidence:
1. How the owner thinks: investigation, analysis, systems thinking and trade-offs.
2. What the owner builds: software, data tools, digital products and experiments.
3. What the owner can solve: practical technical support, troubleshooting, hardware/software and integration problems.
4. How the owner connects disciplines: technology, business, people and usable outcomes.

This is not a conventional CV, an agency website, a SaaS landing page or a dashboard-themed portfolio. It is an editorial, evidence-led record of a working technical practice.

## Design quality bar

The owner explicitly expects the intentionality and interaction quality associated with excellent contemporary Framer sites. Treat Framer as a quality reference, not a mandatory hosting platform or permission to migrate the stack.

Every major design decision must answer:
- **Intent:** What should this moment make the visitor understand or feel?
- **Meaning:** Why does this visual form belong to this content?
- **Hierarchy:** What is noticed first, second and third?
- **Relationship:** How does this section connect to the narrative before and after it?
- **Behaviour:** What does motion or interaction communicate?
- **Trade-off:** What did you deliberately choose not to do, and why?

Do not use a generic dark-tech template, repeated rounded cards, decorative gradients, random glowing orbs, endless pill tags, fake terminal windows, meaningless cursor effects or animation for animation's sake. The current orbital hero and graphite/lime visual language are existing design decisions, not sacred requirements. Critique them honestly and retain only what earns its place.

Use a strong art direction: editorial typography, asymmetric composition, deliberate whitespace, varied project layouts, meaningful visual metaphors, original diagrams and real product evidence. A dark appearance may remain the default, but the site must have a considered light mode and sufficient tonal variety. Signal lime is an accent, not a universal decoration.

Motion may include scroll-linked storytelling, staggered reveals, spring-like transitions, sticky sections, masks, hover states, parallax and page transitions where they improve comprehension. Prefer native CSS/JS and the current static architecture unless a measured benefit justifies a framework. Do not add a framework merely to imitate Framer Motion. Respect reduced-motion preferences and provide keyboard/touch equivalents.

## Content truth rules

- Never invent metrics, clients, employers, qualifications, job titles, dates, project outcomes, user counts or production readiness.
- Distinguish clearly between live, in-development, experimental, archived and conceptual work.
- Separate implemented functionality from planned functionality.
- Do not imply that a simulated demo is connected to live data.
- Do not claim that a project is production-grade unless evidence supports it.
- Do not present private project internals. Public descriptions must remain at a safe, high-level abstraction.
- If a fact is missing or uncertain, leave a clear content TODO in the handoff/report rather than guessing.
- Avoid inflated language such as "visionary", "world-class", "revolutionary" or "expert" unless independently justified.
- Write like a thoughtful person, not a marketing generator. Be specific, plain-spoken and confident without exaggeration.

## Known evidence to work with

Use the content facts and boundaries in [docs/PORTFOLIO-BRIEF.md](docs/PORTFOLIO-BRIEF.md). Validate every claim against the existing public site and the supplied facts. The owner is a digital problem solver, not a Java-only developer.

Potential evidence pillars:
- TradingDashboard: a public-facing market/portfolio data product, currently in development. Public URL: https://nse-portfolio-dashboard.moseskax.workers.dev/ . Public repository: https://github.com/mosesmakaka/TradingDashboard . Do not access or modify private engineering repositories.
- Central Intelligence: public-safe systems thinking and AI coordination concepts. Public repository: https://github.com/mosesmakaka/Central-Intelligence . Do not expose private internals.
- Systems and operating-system experiments, including Hackintosh/OpenCore work. The existing Lenovo IdeaPad 3 case study is an archived build; do not imply it is a current supported product.
- Technical support and practical technology setup, including audio/home-theatre and event sound-system configuration. Present only work the owner has actually described.

## Information architecture

The current site contains Home, Work, Lab, Journal and About. Do not remove routes or useful content without a reasoned migration plan. Improve the narrative and navigation so a visitor can quickly understand:
- who the owner is;
- what they can do;
- what evidence supports those claims;
- how to explore deeper;
- how to contact them.

A strong target experience may include:
- Home: a memorable thesis, a distinctive visual signature, selected evidence, capabilities, approach and contact.
- Work: project index and honest status labels.
- Case studies: problem, context, constraints, contribution, reasoning, implementation, outcome/current state and lessons.
- Capabilities: each capability connected to concrete evidence rather than skill bars.
- About: concise professional story and working principles.
- Lab: real, usable browser demonstrations with explicit data/source labels.
- Journal: retain only if the notes are substantive and useful.

Do not force all content into six pages if the current content model suggests a better structure. Make the visitor journey coherent.

## Engineering constraints

- The current site is a static GitHub Pages project with no framework/build step. Preserve that simplicity unless a concrete requirement makes it inadequate.
- Maintain direct navigation to all existing routes and the legacy `/hackintosh.html` redirect.
- Preserve canonical URLs, page metadata, Open Graph/Twitter metadata, JSON-LD, sitemap, robots.txt, favicon and 404 behaviour.
- Use root-relative assets consistently, because pages exist at different depths.
- Keep content readable if JavaScript fails.
- Avoid introducing unnecessary dependencies, trackers, analytics, remote scripts or paid services.
- Keep images optimised and use real project screenshots or original diagrams.
- All controls must work and expose accessible state.
- Ensure semantic landmarks, logical heading order, visible focus, skip links, keyboard operation, touch-sized controls and accessible contrast in both themes.
- Support reduced motion.
- No horizontal overflow at mobile widths.
- Avoid layout shifts and oversized assets.

## Required workflow

### Phase 1 — audit and creative direction
1. Inspect every route, shared CSS/JS, all images, metadata, sitemap and 404.
2. Inspect the live rendering at desktop, tablet and mobile sizes.
3. Write a concise audit: strengths to preserve, weaknesses to fix, missing evidence, broken interactions and content risks.
4. Develop at least two genuinely distinct art-direction routes internally. Compare their narrative, composition, typography, visual system and motion. Choose one and explain why it best serves the content. Do not ask the owner to make routine design decisions.
5. Produce a page-by-page design specification before broad implementation.

### Phase 2 — build
1. Improve the shared design tokens and components before duplicating styles.
2. Build the home experience first, then carry the visual language through all routes.
3. Use distinct compositions for distinct content. Do not repeat the same card pattern everywhere.
4. Make the strongest project evidence visually prominent and interactive only where interaction adds value.
5. Ensure every link, control, theme switch, menu and demo behaves correctly.

### Phase 3 — critique and verification
1. Run the site locally or in a browser and inspect rendered pages; source inspection alone is insufficient.
2. Review at minimum: 1440px desktop, 1024px tablet, 768px small tablet, 390px mobile and 320px narrow mobile.
3. Test both themes, keyboard-only navigation, reduced motion, touch interactions and JS-disabled content.
4. Check every route, internal link, image, anchor, canonical URL, metadata, sitemap and 404.
5. Check browser console errors and network failures.
6. Perform a deliberate visual critique. Identify at least 8 real weaknesses in the rendered result, fix the meaningful ones, then inspect again. Do not invent weaknesses merely to satisfy the number.
7. Do not claim tests passed unless you ran them and can report the method and result.

### Phase 4 — handoff
Provide:
- the final design rationale;
- what changed and why;
- routes and files changed;
- accessibility/responsive/functional test results;
- known limitations and unresolved content questions;
- commit and PR links;
- any actions the owner must take.

## Acceptance criteria

The work is not complete unless:
- The site has a recognisable visual identity that is not a stock template.
- The homepage communicates the owner's professional value quickly and memorably.
- Project narratives show real reasoning and contribution, not just descriptions.
- At least one meaningful interactive experience demonstrates systems thinking or technical ability.
- Every major claim is backed by evidence or explicitly labelled as a current experiment.
- All existing routes work or have a deliberate, tested redirect.
- The site is responsive, accessible, fast and usable without motion.
- The visual result has been inspected in a browser at multiple sizes.
- The owner can understand the decisions and continue maintaining the site.

**Your job is not to make the site look more complicated. Your job is to make the owner's real capabilities unmistakable through excellent design and evidence.**
