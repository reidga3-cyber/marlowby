// makers.mjs — all 21 makers. Every business and person here is fictional.
// Names and products also appear in js/data.js, which powers site search;
// keep the two in step when you edit one.

const ICON = {
  jar: '<rect x="14" y="16" width="20" height="24" rx="4"/><rect class="accent" x="13" y="9" width="22" height="7" rx="1"/><path d="M14 25h20M14 33h20"/>',
  coffee: '<path d="M14 13h20l3 28H11Z"/><path class="accent" d="M14 13l3-5h14l3 5"/><circle cx="24" cy="27" r="5"/>',
  candle: '<rect x="12" y="21" width="24" height="19" rx="2"/><path d="M12 27h24"/><path class="accent" d="M24 21v-5M24 7c-3 3-3 6 0 8 3-2 3-5 0-8Z"/>',
  tin: '<ellipse cx="24" cy="18" rx="14" ry="5"/><path d="M10 18v12c0 3 6 5 14 5s14-2 14-5V18"/><path class="accent" d="M19 17h1M24 16h1M28 18h1"/>',
  map: '<path d="M8 12l10-4 12 4 10-4v28l-10 4-12-4-10 4Z"/><path d="M18 8v28M30 12v28"/><path class="accent" d="M12 25c4-4 8 4 12 0s8-6 12-2"/>',
  ticket: '<path d="M8 16h32v6a3 3 0 0 0 0 6v6H8v-6a3 3 0 0 0 0-6Z"/><path class="accent" d="M18 22v6M22 20v10M26 23v4M30 21v8"/>',
  bottle: '<path d="M20 6h8v9l4 6v19a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V21l4-6Z"/><path d="M16 26h16v9H16"/><path class="accent" d="M20 11h8M24 28v5"/>',
  popcorn: '<path d="M13 20h22l-3 21H16Z"/><path d="M20 20l1 21M28 20l-1 21"/><path class="accent" d="M13 20c-3-4 1-8 4-6 0-5 6-6 7-2 2-4 8-2 7 2 4-1 6 3 4 6"/>',
  tote: '<path d="M11 18h26l2 23H9Z"/><path class="accent" d="M17 22v-7a7 7 0 0 1 14 0v7"/><path d="M17 34v-5l7-4 7 4v5Z"/>',
  honey: '<path d="M15 14h18v4l3 4v16a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V22l3-4Z"/><path class="accent" d="M24 24l6 3.500v7L24 38l-6-3.500v-7Z"/><path d="M14 9h20v5H14Z"/>',
  mug: '<path d="M11 14h21v22a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z"/><path class="accent" d="M32 19h3a5 5 0 0 1 0 12h-3"/><path d="M11 22c5 3 9-3 14 0s5 1 7 0"/>',
  leaf: '<path d="M24 42V20"/><path d="M24 26C12 26 9 18 9 10c10 0 15 6 15 16Z"/><path class="accent" d="M24 32c9 0 14-5 15-14-9 0-15 5-15 14Z"/>',
  pear: '<path d="M24 42c-8 0-12-6-11-13 1-8 5-14 11-14s10 6 11 14c1 7-3 13-11 13Z"/><path class="accent" d="M24 15V8M20 10l4 5 4-5M20 24h1M27 28h1M20 34h1"/>',
  wheat: '<path d="M24 42V10"/><path d="M24 18c-5 0-7-3-7-7 5 0 7 3 7 7ZM24 18c5 0 7-3 7-7-5 0-7 3-7 7ZM24 27c-5 0-8-3-8-7 5 0 8 3 8 7ZM24 27c5 0 8-3 8-7-5 0-8 3-8 7Z"/><path class="accent" d="M24 36c-5 0-8-3-8-7 5 0 8 3 8 7ZM24 36c5 0 8-3 8-7-5 0-8 3-8 7Z"/>',
  weave: '<rect x="9" y="9" width="30" height="30" rx="2"/><path d="M9 19h10M29 19h10M19 29h10M19 9v10M29 19v10M19 29v10M9 39l4 4M35 39l4 4"/><path class="accent" d="M19 19h10v10H19Z"/>',
  canoe: '<path d="M5 27c6 8 32 8 38 0-5 3-33 3-38 0Z"/><path class="accent" d="M30 8 18 34M16 32l4 6"/><path d="M6 41c4-3 8 3 12 0s8 3 12 0 8 3 12 0"/>',
  drop: '<path d="M18 8h12v6H18ZM16 14h16v24a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z"/><path class="accent" d="M24 21c-4 5-4 11 0 11s4-6 0-11Z"/>',
  hat: '<path d="M11 32c0-12 4-20 13-20s13 8 13 20"/><rect x="8" y="32" width="32" height="8" rx="3"/><circle class="accent" cx="24" cy="9" r="3"/><path class="accent" d="M16 25l4 4 4-4 4 4 4-4"/>',
  chile: '<path d="M30 14c6 8 2 22-16 27 6-6 7-12 7-20 0-6 5-9 9-7Z"/><path class="accent" d="M29 14c0-4 2-6 5-7M25 14c2-2 6-1 8 2"/>',
  soap: '<rect x="8" y="20" width="32" height="18" rx="5"/><path d="M14 26h20"/><circle class="accent" cx="16" cy="12" r="3"/><circle class="accent" cx="26" cy="9" r="2"/><circle class="accent" cx="32" cy="14" r="2.500"/>',
  hearth: '<path d="M10 40V26a14 14 0 0 1 28 0v14Z"/><path d="M18 40v-8a6 6 0 0 1 12 0v8"/><path class="accent" d="M24 12c-4-3 4-4 0-8M24 37c-2-2-1-4 0-6 1 2 2 4 0 6Z"/>',
};

// Building colors by city: [wall, awning, trim, sky] for up to three looks
const LOOKS = {
  savannah: [['#ead9bb', '#5e7a4f', '#2f4a36', '#f2dcc0'], ['#e7cfae', '#96532f', '#4a3325', '#f5e3c3'], ['#dfe0cd', '#7a4b6b', '#4a2f44', '#f2dcc0']],
  detroit: [['#d9b48c', '#8c9fb3', '#273246', '#f1dcae'], ['#e3cba2', '#b3862f', '#33291c', '#f1dcae'], ['#c9ced2', '#96532f', '#3d4b66', '#ecdcb9']],
  asheville: [['#dfe4e2', '#c99a3c', '#3f5a72', '#e3e8e0'], ['#d8cfbf', '#4f6d8a', '#3b4a3a', '#e6ead9'], ['#cfd9cc', '#5e7a4f', '#2f4a36', '#e6ead9']],
  tucson: [['#efc9a2', '#a8456a', '#6a2f3f', '#f9dfbf'], ['#e8b98e', '#b3862f', '#63391f', '#f9dfbf'], ['#f0d5ae', '#2f6f78', '#4f5d3a', '#f7d6b4']],
  duluth: [['#e6ddcf', '#2f6f78', '#24545b', '#dcebea'], ['#c9a577', '#8a5a36', '#4a3325', '#dcebea'], ['#d4dde0', '#8e2f2a', '#2f4358', '#dcebea']],
  'santa-fe': [['#dba67f', '#8e2f2a', '#6a2a22', '#f7dcc0'], ['#e2b694', '#5e7a4f', '#47593a', '#f7dcc0'], ['#d89f78', '#7a4b6b', '#6a3f5d', '#f4d3b9']],
};
const SHAPES = ['storefront', 'workshop', 'stall'];
const BOX = { savannah: ['Savannah, Georgia', 'Box No. 01'], detroit: ['Detroit, Michigan', 'Box No. 02'], asheville: ['Asheville, North Carolina', 'Pilot P1'], tucson: ['Tucson, Arizona', 'Pilot P2'], duluth: ['Duluth, Minnesota', 'Pilot P3'], 'santa-fe': ['Santa Fe, New Mexico', 'Pilot P4'] };

// [id, name, sign, owner, product, icon, quote, story]
const MAKERS = {
  savannah: [
    ['whitfield-pantry', 'Whitfield Pantry', 'WHITFIELD PANTRY', 'Mae Whitfield', 'Peach &amp; Vanilla Bean Preserves', 'jar', 'My grandmother put up peaches every July. Now a jar of hers goes to every state.', "Mae is the third Whitfield to run the family kitchen. She still cooks in copper pots, twelve jars at a time, using fruit from two orchards she can name by row. The vanilla was her mother's idea."],
    ['forsyth-lane-roasters', 'Forsyth Lane Roasters', 'FORSYTH LANE ROASTERS', 'Desmond Hale', 'Chicory Morning Blend Coffee', 'coffee', 'Coffee should taste like the porch you drink it on.', 'Desmond left a shipping job to roast coffee in a carriage house. His morning blend adds a little chicory for a mellow, almost chocolate finish. Neighbors can smell roast day from three streets away.'],
    ['lantern-and-lark', 'Lantern &amp; Lark', 'LANTERN &amp; LARK', 'Priya and Sam Okafor', 'Magnolia &amp; Cedar Candle', 'candle', 'We wanted to bottle the first warm night in May.', 'Priya blends the scents and Sam pours the wax, usually with their twins asleep upstairs. Each candle burns for about 40 hours in a tin made to be reused for keys, seeds, or love notes.'],
    ['odalies-sweet-shop', "Odalie's Sweet Shop", 'ODALIE’S SWEET SHOP', 'Odalie Brooks', 'Benne Wafer Cookies', 'tin', 'Thin as paper, and gone just as fast.', "Benne is the Lowcountry word for sesame, and Odalie toasts hers by ear, pulling the pan when the popping slows. Her wafers follow a recipe card so worn that she finally framed it."],
    ['tidewater-paper', 'Tidewater Paper Co.', 'TIDEWATER PAPER CO.', 'June Castellano', 'Letterpress Squares Map', 'map', 'Every square has a shape you can feel with your thumb.', 'June prints on a hand-fed press that weighs as much as a small car. For Box No. 01 she drew the historic squares from memory, then walked them all to check her work. She had missed one bench.'],
    ['hollis-walking-tours', 'Hollis Walking Tours', 'HOLLIS WALKING TOURS', 'Reuben Hollis', 'Squares After Dark Audio Walk', 'ticket', 'History is better at a walking pace.', "A retired history teacher, Reuben has led evening walks for nineteen years. His audio walk brings the same stories to your own living room, with rain on the bricks and a ferry horn recorded on site."],
  ],
  detroit: [
    ['rosalinds-kitchen', "Rosalind's Kitchen", 'ROSALIND’S KITCHEN', 'Rosalind Pierce', 'Smoked Chili Hot Sauce', 'bottle', 'Heat is easy. Flavor takes all weekend.', 'Rosalind smokes her peppers over cherry wood behind the same brick building where her grandfather ran a lunch counter. She bottles on Mondays and sells out by Thursday.'],
    ['odell-and-daughters', 'Odell &amp; Daughters', 'ODELL &amp; DAUGHTERS', 'Marcus Odell', 'Coney-Spice Kettle Corn', 'popcorn', 'My girls named it, taste it, and tell me when it is wrong.', 'Marcus bought a used kettle to pay for one summer camp. Five years later his daughters, Nia and Joy, run the counter on Saturdays and have final say on every new flavor.'],
    ['assembly-line-press', 'Assembly Line Press', 'ASSEMBLY LINE PRESS', 'Tasha Greer', 'Screen-Printed City Tote', 'tote', 'This city knows how to make a thing a thousand times and still care.', 'Tasha teaches free screen-printing classes on Sunday afternoons, and many of her students now work in the shop. Every tote is printed by hand and signed inside the hem.'],
  ],
  asheville: [
    ['foggy-hollow-honey', 'Foggy Hollow Honey', 'FOGGY HOLLOW HONEY', 'Walt and Ellie Moss', 'Sourwood Honey', 'honey', 'Sourwood trees bloom for about six weeks a year. We bottle every drop by hand.', 'Walt and Ellie keep forty hives on a steep hillside that no tractor can reach. Some summers the bloom is generous and some it is not, so every jar is marked with its year.'],
    ['two-rivers-pottery', 'Two Rivers Pottery', 'TWO RIVERS POTTERY', 'Nadia Ferrell', 'Hand-Thrown Mug', 'mug', 'A mug should fit your hand like it was waiting for you.', "Nadia set up her wheel in an old feed warehouse near the water. Her blue glaze, mixed from local clay and wood ash, never comes out the same way twice, and that is the point."],
    ['ridgeline-apothecary', 'Ridgeline Apothecary', 'RIDGELINE APOTHECARY', 'Cal Brightwater', 'Mountain Mint Herbal Tea', 'leaf', 'I grow what the mountain already likes to grow.', 'Cal farms two terraced acres of native herbs and dries them in a converted tobacco barn. The mint is cut at dawn, when the leaves hold the most oil.'],
  ],
  tucson: [
    ['desert-bloom-kitchen', 'Desert Bloom Kitchen', 'DESERT BLOOM KITCHEN', 'Lucia Ramos', 'Prickly Pear Syrup', 'pear', 'People think the desert is empty. I think it is a pantry.', 'Lucia gathers prickly pear fruit each August with tongs, thick gloves, and her very patient cousins. The syrup is bright pink, a little tart, and wonderful over ice.'],
    ['old-pueblo-mill', 'Old Pueblo Mill', 'OLD PUEBLO MILL', 'Hector Vance', 'Mesquite Pancake Mix', 'wheat', 'Mesquite pods were here long before wheat was.', 'Hector rescued a small stone mill from a barn sale and taught himself to run it. He buys mesquite pods from families around the neighborhood, so on milling day the line goes out the door.'],
    ['barrio-loom', 'Barrio Loom', 'BARRIO LOOM', 'Inés Calder', 'Hand-Woven Coasters', 'weave', 'I weave the sky at 7:15 in July.', 'Inés learned to weave from an aunt and dyes her cotton with marigold, walnut, and indigo. Each set of four coasters is a different minute of the same sunset.'],
  ],
  duluth: [
    ['lakewalk-wild-rice', 'Lakewalk Wild Rice Co.', 'LAKEWALK WILD RICE', 'Anna Lindqvist', 'Hand-Harvested Wild Rice', 'canoe', 'We harvest by canoe, the slow way. Marlowby lets us tell that story to the whole country.', 'Anna and her crew pole through the shallows each September and knock ripe grain gently into the boat. Plenty falls back into the water, which is how next year gets planted.'],
    ['superior-sauna-goods', 'Superior Sauna Goods', 'SUPERIOR SAUNA GOODS', 'Erik Halvorsen', 'Cedar Sauna Oil', 'drop', 'When it is ten below, warmth is a craft.', 'Erik builds saunas in winter and distills cedar oil from the trimmings, so nothing goes to waste. Three drops in hot water will make any bathroom feel like a cabin.'],
    ['lift-bridge-wool', 'Lift Bridge Wool', 'LIFT BRIDGE WOOL', 'Greta Sorensen', 'Merino Knit Hat', 'hat', 'If it keeps out the lake wind, it will keep out yours.', 'Greta knits in a window that faces the harbor and counts ships between rows. The zigzag around each hat follows the steel of the bridge outside.'],
  ],
  'santa-fe': [
    ['placita-chile', 'Placita Chile Co.', 'PLACITA CHILE CO.', 'Tomás Archuleta', 'Red Chile Powder', 'chile', 'Red chile is our family tree, ground fine.', "Tomás hangs his chile to dry in long strings along the south wall, the way his parents did. He grinds it in small batches so that it tastes of fruit first and fire second."],
    ['juniper-and-sage', 'Juniper &amp; Sage Soapworks', 'JUNIPER &amp; SAGE', 'Willa Chee', 'Juniper Sage Soap', 'soap', 'I want it to smell like rain is about to happen.', 'Willa cures every bar for six weeks on cedar racks. The speckles are ground juniper berries, collected on walks with her dog, Biscuit, who is listed on the website as Head of Quality.'],
    ['adobe-hearth', 'Adobe Hearth Ceramics', 'ADOBE HEARTH', 'Rosa Montaño', 'Piñon Incense &amp; Clay Burner', 'hearth', 'One small fire can make anywhere feel like home.', "Rosa shapes each burner after the rounded corner fireplace in her grandmother's kitchen. The piñon incense is pressed next door by her brother, who claims he had the idea first."],
  ],
};

export function makerCards(city) {
  const [where, box] = BOX[city];
  return MAKERS[city].map(([id, name, sign, owner, product, icon, quote, story], i) => {
    const [wall, awning, trim, sky] = LOOKS[city][i % 3];
    const shape = SHAPES[(i + Object.keys(MAKERS).indexOf(city)) % 3];
    return `<article class="maker-card" id="${id}" data-tilt data-reveal-item style="--wall: ${wall}; --awning: ${awning}; --trim: ${trim}; --maker-sky: ${sky}">
            <div class="maker-card__art" aria-hidden="true"><svg viewBox="0 0 320 240"><use href="#${shape}"/><text x="160" y="93" text-anchor="middle" fill="#f6efe1" font-family="Bodoni Moda, Georgia, serif" font-size="12" letter-spacing="1" textLength="172" lengthAdjust="spacingAndGlyphs">${sign}</text></svg></div>
            <div class="maker-card__body">
              <p class="maker-card__where">${where} · ${box}</p>
              <h4 class="maker-card__name">${name}</h4>
              <p class="maker-card__owner">${owner}</p>
              <p class="maker-card__quote">“${quote}”</p>
              <p>${story}</p>
              <p class="maker-card__made"><svg class="line-art" viewBox="0 0 48 48" aria-hidden="true">${ICON[icon].replaceAll('.500', '.5')}</svg><span><b>${product}</b>${box}</span></p>
            </div>
          </article>`;
  }).join('\n          ');
}
