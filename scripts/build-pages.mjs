// build-pages.mjs
// Assembles the finished HTML pages. Run with: npm run pages
//
// Every page shares the same header, footer, and search box. Instead of
// copying that code ten times, each piece lives once in src/partials and
// this script pastes it into every page. The output is plain HTML files
// in the main folder: no server or framework is needed to view them.
//
//   src/pages/*.html     the unique middle of each page, with a title and
//                        description at the top between "---" lines
//   src/partials/*.html  shared pieces, pulled in with {{> name}}
//   src/content/*.mjs    the cities, makers, and U.S. map
//   {{makers detroit}}   prints the maker cards for one city
//   {{map}}              prints the U.S. map
//   {{ailog}}            prints AI-USAGE-LOG.md as a styled logbook

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { makerCards } from './../src/content/makers.mjs';
import { mapSvg } from './../src/content/map.mjs';
import { citySection } from './../src/content/cities.mjs';
import { aiLog } from './../src/content/ailog.mjs';

const partial = (name) => readFileSync(`src/partials/${name}.html`, 'utf8').trimEnd();

// Replace every {{...}} tag; partials may contain tags of their own
function fill(text) {
  return text.replace(/\{\{(>?)\s*([\w-]+)\s*([\w-]*)\s*\}\}/g, (_, isPartial, name, arg) => {
    if (isPartial) return fill(partial(name)).trimStart();
    if (name === 'makers') return makerCards(arg);
    if (name === 'map') return mapSvg(arg);
    if (name === 'city') return fill(citySection(arg));
    if (name === 'ailog') return aiLog();
    throw new Error(`Unknown tag: ${name}`);
  });
}

for (const file of readdirSync('src/pages')) {
  const raw = readFileSync(`src/pages/${file}`, 'utf8');
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));

  // Mark the current page in the main menu so screen readers and CSS know where we are
  const nav = partial('header').replace(`<li><a href="${file}"`, `<li><a href="${file}" aria-current="page"`);
  // "script: cities fx/route-map" loads js/cities.js and js/fx/route-map.js
  const extra = (meta.script || '').split(/\s+/).filter(Boolean).map((s) => `\n  <script src="js/${s}.js" defer></script>`).join('');
  const isHome = file === 'index.html';

  const html = `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${meta.basefix ? partial('basefix') + '\n' : ''}  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}">
  <meta name="theme-color" content="#163027">
  <meta property="og:title" content="${meta.title}">
  <meta property="og:description" content="${meta.description}">
  <meta property="og:type" content="website">
${meta.noindex ? '  <meta name="robots" content="noindex">\n' : ''}  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
  <!-- Load the headline font early so the big title appears in Bodoni right away -->
  <link rel="preload" href="fonts/bodoni-moda-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/main.css">
${partial('feature-check')}
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

${meta.storefronts ? partial('storefront') + '\n\n' : ''}  ${nav.trimStart()}

  <main id="main">
${fill(body).trimEnd()}
  </main>

${partial('footer').replace(/^/, '')}

${partial('scripts')}${extra}
</body>
</html>
`;
  writeFileSync(file, html);
  console.log('built', file);
}
