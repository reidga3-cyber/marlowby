# Marlowby Site Guide

A plain-English tour of how the Marlowby site is built, for our team and for the judges.
BPA Website Design and Development Team (Event 365), 2026–27. Live site: https://getmarlowby.com/

Marlowby is a **fictional** monthly subscription box. Each box features the small businesses of one real U.S. city. Every business, person, product, and testimonial on the site is made up. The city facts are real, and their sources are listed on the Credits page.

---

## 1. The pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | 3D box hero, split-flap stats, three steps, Box No. 01, postcards, route map, makers, mission, testers, plans |
| How It Works | `how-it-works.html` | The three steps in detail, a month at Marlowby, and the FAQ (`#faq`) |
| This Month | `box.html` | Box No. 01 (Savannah) unboxed item by item |
| Cities | `cities.html` | Interactive route map, plus a section for each of the six cities with fun facts |
| Makers | `makers.html` | All 21 makers, grouped by city, each with its own `#id` |
| Plans | `plans.html` | Plan comparison, monthly/prepaid price toggle, gift section (`#gift`), short FAQ |
| Subscribe | `subscribe.html` | Sign-up form with friendly validation and a stamped "Welcome aboard" card. Nothing is sent anywhere |
| About | `about.html` | Our story and the Maker Promise (`#makers-promise`) |
| Credits | `credits.html` | Works Cited for every font, library, tool, and fact source |
| AI Usage Log | `ai-usage.html` | Every time AI helped, built automatically from `AI-USAGE-LOG.md` |
| 404 | `404.html` | "Lost in the mail" page for any wrong address |

## 2. How the files fit together

```
src/pages/      the unique middle of each page (edit these, not the root .html files)
src/partials/   shared pieces: header, footer, postcards, storefront drawings, plan cards
src/content/    data turned into HTML: makers, cities, the U.S. map, the AI log
scripts/        build-pages.mjs (assembles pages), serve.mjs (offline test server)
scss/           styles, split into tokens, base, layout, components, and pages
js/main.js      shared behavior: menu, search, smooth scroll, reveals, tilt, loading the 3D hero
js/fx/          one small file per motion effect (see section 4)
js/src/         the 3D hero box source (bundled with Three.js into js/hero-box.min.js)
fonts/, vendor/ every font and library, stored locally so the site works with no internet
```

**Commands** (run in the project folder):

- `npm run pages`: rebuilds the HTML pages from `src/`
- `npm run css`: turns the SCSS into `css/main.css`
- `npm run js`: rebuilds the 3D hero bundle
- `npm run build`: does all of the above
- `npm run serve`: starts the offline preview at http://localhost:8080

**Why a page builder?** The header, footer, and search box appear on all 11 pages. `build-pages.mjs` keeps one copy of each and pastes it into every page. The output is plain HTML, so the site needs no server or framework to run.

## 3. Design system

- **Direction:** a "Gilded Postmark" hybrid that mixes luxury (deep forest green, gold hairlines, Bodoni headlines) with local warmth (paper, postcards, stamps, kraft labels).
- **Tokens:** every color, font, size, and space is a CSS custom property in `scss/base/_tokens.scss`.
- **Fonts:**
  - Bodoni Moda for headlines, held at optical size 14 so its thin strokes stay readable.
  - Instrument Sans for body text.
  - DM Mono for postal labels.
  - All three are served from our own `fonts/` folder.
- **Fluid type:** sizes use `clamp()`, so text scales smoothly with the screen.
- **Header:** the full menu shows at 1200px and wider. Narrower screens get a menu button, so the header always stays on one line.

## 4. How each 3D and motion effect works

All of these share the same rules:

- **Built in code:** they use CSS 3D transforms, SVG, and GSAP. No downloaded models or images. Claude Code helped write the code (see section 8).
- **Play once:** each effect plays the first time its section scrolls into view, then stays still.
- **Reduced motion:** visitors who ask for reduced motion see the finished picture, with no movement.
- **Without JavaScript:** the content is all still there and still makes sense.

The shared helpers are `Marlowby.motionOK` and `Marlowby.playOnce()` in `main.js`.

### The 3D box (homepage hero), `js/src/hero-box.js`
- **Built in Three.js from code:** simple boxes and cylinders make the box, the lid, six products, and postcards. Every label is drawn on a hidden `<canvas>` and wrapped on as a texture.
- **Scroll-driven:** scrolling sets a number from 0 to 1, and each frame moves the lid, items, and cards to match it.
- **Loaded late:** it's the only heavy file (about 500 KB). The page shows a hand-drawn SVG box first, and the 3D file loads only after the visitor first scrolls, moves the mouse, or taps.
- **Skipped when needed:** it doesn't load at all without WebGL, with reduced motion, or with data saver on.
- **Pauses off screen:** it stops drawing when you scroll away from it.

### The route map (homepage and Cities), `js/fx/route-map.js`
- **The outline:** about 250 longitude/latitude points, plotted with Claude Code. The build script flattens them with the Albers projection (the one most U.S. maps use) and draws a smooth curve through them (a Catmull-Rom spline).
- **Rising from the table:** the map starts tilted back with CSS `rotateX`, seen through `perspective`, like a map lying flat. GSAP stands it up.
- **Pins drop:** each pin falls with a bounce in route order, and its shadow on the "ground" grows as it falls.
- **The line draws itself:** the dotted route shows through a mask made of one path per leg. Drawing a leg means shrinking its `stroke-dashoffset` to zero.
- **The courier box:** a tiny box rides the tip of each leg. Every frame, we ask the path for its point at the current length (`getPointAtLength`) and move the box there.
- **Arrival:** when the box arrives, the pin pulses once and the city name fades in.

### Split-flap numbers (homepage stats), `js/fx/flipboard.js`
- Each character becomes a tile cut in half across the middle, like a train station departure board.
- The still top half shows the next character, and the still bottom half shows the current one.
- A hinged "leaf" carries the current top half on its front and the next bottom half on its back.
- GSAP rotates the leaf down 180°. Halfway through, the front hides (`backface-visibility`) and the back shows, so the next character drops into place.
- Repeating that a few times rolls each number to its value, left to right.
- The real number stays in the page for screen readers.

### Dealt and flipping postcards (homepage), `js/fx/postcards.js`
- **Deal:** every card starts in one "deck" above the grid, tipped back in 3D. GSAP sends them out one by one to land flat in their own spots. We measure each card's distance from the deck, so it works at any screen size.
- **Flip:** each card has two faces. The back is turned 180° and hidden until it faces you. Hovering, or focusing with the keyboard, turns the card over to its postmarked back, which has a fun fact and "Visit".
- **By keyboard:** Tab to a card and it flips over. Space turns it back and forth, Escape turns it face up, and Enter opens the city.
- **On phones:** the first tap flips the card and the second tap opens the city. Without JavaScript, a tap opens the city right away.

### Hopping box (three steps on Home and How It Works), `js/fx/step-box.js`
- **The cube:** six squares, each turned to face one direction and pushed out by half the cube's size (`translateZ`). That folds them into a solid green box with a gold ribbon.
- **Landing spots:** we measure where each step icon sits, using `offsetTop`, which ignores animations in progress.
- **Moving:** scrolling decides which step the box should be on. The box then makes the whole hop (an arc and a half turn) and lands, so it never hangs in mid-air. It only moves forward.

### Opening storefronts (Home and Makers), `js/fx/storefronts.js`
- **One drawing, reused:** all 24 storefronts reuse three shared SVG drawings.
- **Two variables control each copy:** `--roll` squashes the awning (0 = rolled up, 1 = down) and `--lit` fades the window lights. CSS variables pass from each card into its copy of the drawing.
- **The animation:** GSAP rolls each awning down with a bounce, then flickers the lights on like an old sign.
- **The tilt:** the gentle 3D lean toward the mouse reuses the tilt code in `main.js`.

### Welcome stamp (Subscribe success), `js/fx/stamp.js`
- **The stamp:** it's built from CSS 3D blocks: a wooden block with a red rubber pad, a neck, and a round knob that turns to face you.
- **The sequence:**
  1. The postcard tips back to lie on a "table".
  2. The stamp drops onto it (`translateZ` down to just above the ink) and the card thumps.
  3. The rough red ink appears. It's an SVG roughened with a noise filter, printed on a small cream label and lifted 2px toward the viewer, so it always sits on top of the trees and sun and stays readable.
  4. The stamp lifts away, and the card stands up so "WELCOME ABOARD" is easy to read.
- **What we learned:** blend modes and see-through elements flatten CSS 3D in Chrome, so the stamp never fades. It just lifts out of view. In Firefox, a blend mode on the postcards' highlight broke the flip, and in Safari a `will-change` hint made the tilted postcard vanish, so neither is used there.

## 5. Accessibility

- **Contrast:** all text meets WCAG AA. We measured it from real screen pixels, including text on dark green.
- **Keyboard and screen readers:**
  - A skip link, and a thick focus outline on everything you can Tab to: dark green on light sections, light gold on dark ones. Map pins draw their own ring.
  - Everything works without a mouse (see the table below).
  - `aria-current` on the current page in the menu.
  - `aria-expanded` on the menu button.
  - A real `<dialog>` for search.
  - Live regions for form errors and the map panel.

| Feature | Keys |
|---|---|
| Postcards | Tab flips, Space turns, Escape turns face up, Enter visits |
| Map pins | Tab previews the city, Enter jumps to it |
| Filters, price toggle, FAQ | Enter or Space |
| Search | `/` or Enter opens, type to search, Tab to a result, Escape closes |
| Phone menu | Enter or Space opens and moves into the menu, Tab loops inside the header, Escape closes |
| Plan picker | Arrow keys |
| Form | Tab between fields, Space for checkboxes, Enter to submit |

In Safari on a Mac, Tab skips links unless you hold Option (Option + Tab) or turn on "Press Tab to highlight each item on a webpage" in Safari's Advanced settings. That's Safari's own rule for every website.

- **Form:** friendly error messages that are tied to their fields. The first problem field gets focus.
- **Motion:** `prefers-reduced-motion` turns off smooth scrolling, the 3D hero, and every effect, and shows the finished state instead.
- **Without JavaScript:**
  - The navigation wraps onto its own row.
  - Map pins are normal links.
  - Postcards open their city.
  - Numbers show as plain text.

## 6. Speed

- **Nothing from other servers:** every font and library is stored locally and served from our own site, with no CDNs.
- **The big file waits:** Three.js (about 500 KB) loads only after the visitor first interacts, and only on the homepage.
- **The effect files are small:** all six together are about 20 KB before compression. Each page loads only the ones it uses.
- **Headline font first:** it's preloaded, so the big title appears in Bodoni right away.

## 7. Testing

- **Validators:** W3C HTML and CSS validators, with 0 errors on every page.
- **Lighthouse:** run on every page, mobile and desktop.
- **Links:** an automated check of every internal link on every page.
- **Browser tests:** we tested in headless Chrome at 320, 390, 600, 900, 1024, 1180, 1200, 1280, and 1440px wide. We also tested the form, filters, toggles, and each effect with motion on and off.
- **Three browser engines:** Chrome, Firefox, and WebKit (the engine inside Safari), on every page at 7 screen sizes from 320 to 1440px, plus 41 keyboard-only checks in each.
- **Slow computers:** in Chrome with the CPU slowed down 4 times, every animation stayed at 115 frames per second or more on our test Mac.
- **Offline:** `npm run serve` with no internet connection.

## 8. Using AI

Our team used Claude Code (Anthropic) to help write code, illustrations in code, and copy. Every use is dated in `AI-USAGE-LOG.md`, which the site also shows as a styled page (`ai-usage.html`). Our team set the direction and requirements and reviewed and tested everything.
