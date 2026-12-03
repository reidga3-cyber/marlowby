// cities.mjs — the six city sections on cities.html.
// Fun facts are real; their sources are listed on credits.html.

export const CITIES = {
  savannah: { name: 'Savannah', state: 'Georgia', coords: '32.0809° N · 81.0912° W', status: 'Box No. 01 · Ships March 2027', link: ['box.html', 'Unbox Savannah'],
    intro: 'Savannah does things slowly and well. Morning light comes through the moss, the squares fill with neighbors, and someone on every block is baking. Our first official box follows that pace, from breakfast coffee to an after-dark walk.',
    facts: ['Founded by James Oglethorpe in 1733, Savannah is the oldest city in Georgia.', 'Its street plan, built around a repeating pattern of public squares, is one of the outstanding examples of 18th-century town planning in North America.'] },
  detroit: { name: 'Detroit', state: 'Michigan', coords: '42.3314° N · 83.0458° W', status: 'Box No. 02 · Ships April 2027', link: ['subscribe.html', 'Reserve Box No. 02'],
    intro: 'Detroit makes things, and it makes them to last. Box No. 02 visits a third-generation hot sauce kitchen, a father-and-daughters popcorn shop, and a print studio that still pulls every bag by hand.',
    facts: ['In 1909, Wayne County paved a mile of Woodward Avenue in Detroit that a state historical marker calls the first mile of concrete highway in the world.', 'That famous mile ran between Six Mile and Seven Mile Roads.'] },
  asheville: { name: 'Asheville', state: 'North Carolina', coords: '35.5951° N · 82.5515° W', status: 'Pilot Box P1 · Shipped August 2026', link: ['#map', 'Back to the map'],
    intro: 'Our very first pilot box went to the Blue Ridge. Testers opened sourwood honey, a mug thrown in a riverside studio, and a mountain mint tea that filled the whole kitchen.',
    facts: ['The French Broad River, which runs through Asheville, is one of the few major rivers in the country that flow north.', 'It is also thought to be one of the oldest rivers in the world, although nobody knows exactly where it ranks.'] },
  tucson: { name: 'Tucson', state: 'Arizona', coords: '32.2226° N · 110.9747° W', status: 'Pilot Box P2 · Shipped September 2026', link: ['#map', 'Back to the map'],
    intro: 'The desert turned out to be the sweetest box of the pilot season. Prickly pear syrup, mesquite pancakes, and coasters woven in the colors of a monsoon sunset.',
    facts: ['In 2015, Tucson became the first city in the United States to be named a UNESCO City of Gastronomy.', 'The saguaro cactus usually waits until it is at least 50 to 70 years old to grow its first arm.'] },
  duluth: { name: 'Duluth', state: 'Minnesota', coords: '46.7867° N · 92.1005° W', status: 'Pilot Box P3 · Shipped October 2026', link: ['#map', 'Back to the map'],
    intro: 'Box P3 was packed for cold mornings: wild rice harvested by canoe, cedar oil for the sauna, and a knit hat made to face the wind off Lake Superior.',
    facts: ["Duluth's Aerial Lift Bridge was completed in 1905, when it carried people across the canal in a hanging gondola.", 'It was rebuilt in 1929 with a roadway that lifts to let ships pass underneath.'] },
  'santa-fe': { name: 'Santa Fe', state: 'New Mexico', coords: '35.6870° N · 105.9378° W', status: 'Pilot Box P4 · Shipped November 2026', link: ['#map', 'Back to the map'],
    intro: 'The last pilot smelled the best. Red chile from a family farm, juniper soap, and piñon incense with a small clay burner shaped like an adobe hearth.',
    facts: ['Founded in 1610, Santa Fe is the oldest state capital in the United States.', 'The city sits about 7,000 feet above sea level.'] },
};
const MAKERS = {
  savannah: [['whitfield-pantry', 'Whitfield Pantry'], ['forsyth-lane-roasters', 'Forsyth Lane Roasters'], ['lantern-and-lark', 'Lantern &amp; Lark'], ['odalies-sweet-shop', "Odalie's Sweet Shop"], ['tidewater-paper', 'Tidewater Paper Co.'], ['hollis-walking-tours', 'Hollis Walking Tours']],
  detroit: [['rosalinds-kitchen', "Rosalind's Kitchen"], ['odell-and-daughters', 'Odell &amp; Daughters'], ['assembly-line-press', 'Assembly Line Press']],
  asheville: [['foggy-hollow-honey', 'Foggy Hollow Honey'], ['two-rivers-pottery', 'Two Rivers Pottery'], ['ridgeline-apothecary', 'Ridgeline Apothecary']],
  tucson: [['desert-bloom-kitchen', 'Desert Bloom Kitchen'], ['old-pueblo-mill', 'Old Pueblo Mill'], ['barrio-loom', 'Barrio Loom']],
  duluth: [['lakewalk-wild-rice', 'Lakewalk Wild Rice Co.'], ['superior-sauna-goods', 'Superior Sauna Goods'], ['lift-bridge-wool', 'Lift Bridge Wool']],
  'santa-fe': [['placita-chile', 'Placita Chile Co.'], ['juniper-and-sage', 'Juniper &amp; Sage Soapworks'], ['adobe-hearth', 'Adobe Hearth Ceramics']],
};

export function citySection(slug) {
  const c = CITIES[slug], band = Object.keys(CITIES).indexOf(slug) % 2 ? 'linen' : 'paper';
  return `<section class="section band-${band} city" id="${slug}" aria-labelledby="${slug}-title">
      <div class="container city__grid" data-reveal>
        <div class="city__card" data-reveal-item>{{> art-${slug}}}</div>
        <div class="city__body" data-reveal-item>
          <p class="eyebrow">${c.status}</p>
          <h2 class="title-l" id="${slug}-title">${c.name}, <em>${c.state}</em></h2>
          <p class="city__coords">${c.coords}</p>
          <p class="lead">${c.intro}</p>
          <h3 class="label-heading">Fun facts</h3>
          <ul class="facts">
${c.facts.map((f) => `            <li>${f}</li>`).join('\n')}
          </ul>
          <h3 class="label-heading">Makers from ${c.name}</h3>
          <ul class="tag-list">
${MAKERS[slug].map(([id, name]) => `            <li><a href="makers.html#${id}">${name}</a></li>`).join('\n')}
          </ul>
          <a class="link-arrow" href="${c.link[0]}">${c.link[1]}</a>
        </div>
      </div>
    </section>`;
}
