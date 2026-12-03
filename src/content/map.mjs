// map.mjs — draws the U.S. map from code.
// OUTLINE is our own simplified list of [longitude, latitude] points around
// the lower 48 states. project() flattens the globe using the Albers equal-
// area formula, the projection most printed U.S. maps use. City pins go
// through the same formula, so they always land in the right place.

const OUTLINE = [[-124.7,48.38],[-123.0,48.15],[-122.4,47.3],[-122.75,49],[-115,49],[-105,49],[-95.15,49],[-95.15,49.38],[-94.6,48.7],[-93,48.6],[-91.4,48.07],[-89.6,48],[-91,47.2],[-92.1,46.75],[-90.9,46.95],[-90.4,46.57],[-89.2,46.85],[-88.4,47.37],[-87.9,47.47],[-88.4,46.9],[-87.4,46.5],[-86.1,46.67],[-85,46.77],[-84.4,46.5],[-83.9,46],[-84.7,45.95],[-85.6,46.05],[-86.5,45.85],[-87,45.7],[-87.6,45.1],[-88,44.55],[-87.3,44.9],[-87,45.3],[-87.5,44.4],[-87.75,43.7],[-87.9,43],[-87.8,42.3],[-87.5,41.65],[-86.9,41.72],[-86.5,42.1],[-86.2,42.8],[-86.5,43.6],[-86.25,44.7],[-85.6,45.2],[-85.5,44.8],[-85,45.4],[-84.75,45.77],[-83.4,45.2],[-83.3,44.3],[-83.9,43.7],[-82.95,44.07],[-82.45,43],[-82.5,42.6],[-83.1,42.25],[-83.45,41.72],[-82.7,41.5],[-81.7,41.5],[-80.1,42.15],[-78.9,42.85],[-79.05,43.26],[-77.5,43.27],[-76.2,43.55],[-76.3,44.1],[-75,44.95],[-71.5,45.01],[-70.8,45.4],[-70.3,45.9],[-70,46.7],[-69.2,47.45],[-68.3,47.36],[-67.8,47.07],[-67.8,45.7],[-67,44.85],[-68.2,44.3],[-69,44],[-70.2,43.6],[-70.75,43],[-70.8,42.6],[-71,42.3],[-70.6,41.95],[-70.1,42.05],[-69.95,41.7],[-70.7,41.55],[-71.4,41.45],[-72.9,41.25],[-73.7,40.95],[-72,41.05],[-73.9,40.57],[-74.1,39.8],[-74.9,38.95],[-75.5,39.5],[-75.1,38.8],[-75.2,38],[-75.95,37.15],[-75.9,37.9],[-76.3,39],[-76.4,38.3],[-76.3,37],[-75.95,36.8],[-75.55,35.25],[-76.55,34.65],[-77.9,33.9],[-79.1,33.3],[-79.9,32.7],[-80.9,32],[-81.4,31],[-81.3,29.9],[-80.55,28.45],[-80.05,26.8],[-80.2,25.6],[-80.8,25.15],[-81.75,25.95],[-82.2,26.9],[-82.75,27.8],[-82.7,28.7],[-83.4,29.5],[-84.1,30.08],[-85.3,29.7],[-86.3,30.38],[-88,30.25],[-89.3,30.3],[-89.6,30.15],[-89.2,29.1],[-90.2,29.15],[-91.3,29.3],[-92.3,29.55],[-93.8,29.7],[-94.75,29.35],[-95.9,28.6],[-97.1,27.8],[-97.4,27.2],[-97.15,25.95],[-98.2,26.1],[-99.1,26.4],[-99.5,27.5],[-100.3,28.3],[-101,29.4],[-102.3,29.87],[-103.1,28.98],[-104.5,29.6],[-105,30.65],[-106.5,31.75],[-108.2,31.78],[-108.2,31.33],[-111.07,31.33],[-114.8,32.5],[-117.12,32.53],[-117.3,33.1],[-118.4,33.75],[-118.5,34.03],[-119.2,34.15],[-120.5,34.45],[-120.65,35.15],[-121.9,36.6],[-122.5,37.5],[-123,38],[-123.8,39.3],[-124.35,40.4],[-124.1,41.5],[-124.5,42.85],[-124.05,44.7],[-123.95,46.2],[-124.1,46.9]];

// In route order: the four pilots, then the first season.
// dx, dy, and anchor place each label clear of the route line.
const STOPS = [
  { slug: 'asheville', name: 'Asheville', state: 'North Carolina', no: 'P1', lon: -82.55, lat: 35.6, dx: -10, dy: -26, anchor: 'middle' },
  { slug: 'tucson', name: 'Tucson', state: 'Arizona', no: 'P2', lon: -110.97, lat: 32.22, dx: 0, dy: 38, anchor: 'middle' },
  { slug: 'duluth', name: 'Duluth', state: 'Minnesota', no: 'P3', lon: -92.1, lat: 46.79, dx: -18, dy: -8, anchor: 'end' },
  { slug: 'santa-fe', name: 'Santa Fe', state: 'New Mexico', no: 'P4', lon: -105.94, lat: 35.69, dx: -14, dy: -18, anchor: 'end' },
  { slug: 'savannah', name: 'Savannah', state: 'Georgia', no: '01', lon: -81.09, lat: 32.08, dx: -20, dy: 22, anchor: 'end' },
  { slug: 'detroit', name: 'Detroit', state: 'Michigan', no: '02', lon: -83.05, lat: 42.33, dx: 20, dy: 24, anchor: 'start' },
];

const rad = (d) => (d * Math.PI) / 180;
const [p1, p2, lat0, lon0] = [29.5, 45.5, 37.5, -96].map(rad);
const n = (Math.sin(p1) + Math.sin(p2)) / 2;
const C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
const rho = (lat) => Math.sqrt(C - 2 * n * Math.sin(lat)) / n;
function project(lon, lat) {
  const t = n * (rad(lon) - lon0), r = rho(rad(lat));
  return [480 + 1240 * r * Math.sin(t), 300 - 1240 * (rho(lat0) - r * Math.cos(t))].map((v) => +v.toFixed(1));
}
const line = (pts) => 'M' + pts.map((p) => project(...p).join(' ')).join('L');
const range = (a, b, step) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);

export function mapSvg(kind) {
  const teaser = kind === 'teaser';
  // Add points along long straight borders so they curve like the real 49th parallel
  const pts = OUTLINE.flatMap((p, i) => {
    const q = OUTLINE[(i + 1) % OUTLINE.length], k = Math.ceil(Math.abs(q[0] - p[0]) / 2.5) || 1;
    return Array.from({ length: k }, (_, j) => [p[0] + ((q[0] - p[0]) * j) / k, p[1] + ((q[1] - p[1]) * j) / k]);
  });
  const grid = [...range(-120, -70, 10).map((lo) => line(range(24, 50, 2).map((la) => [lo, la]))),
    ...range(25, 50, 5).map((la) => line(range(-126, -66, 3).map((lo) => [lo, la])))].join('');
  const at = STOPS.map((s) => project(s.lon, s.lat));
  // A gentle curve from each stop to the next
  const route = at.slice(1).reduce((d, [x, y], i) => {
    const [a, b] = at[i];
    return d + `Q${((a + x) / 2).toFixed(1)} ${((b + y) / 2 - 46).toFixed(1)} ${x} ${y}`;
  }, `M${at[0].join(' ')}`);
  const pins = STOPS.map((s, i) => {
    const [x, y] = at[i], season = s.no.startsWith('P') ? 'pilot' : 'season';
    const pin = `<circle class="map__hit" r="34"/><circle class="map__ring" r="15"/><circle class="map__dot" r="10"/><text class="map__no" y="4">${s.no}</text><text class="map__label" paint-order="stroke" x="${s.dx}" y="${s.dy}" text-anchor="${s.anchor}">${s.name}</text>`;
    return teaser
      ? `        <g class="map__stop map__stop--${season}" transform="translate(${x} ${y})">${pin}</g>`
      : `        <a class="map__stop map__stop--${season}" href="#${s.slug}" data-city="${s.slug}" data-season="${season}" transform="translate(${x} ${y})" aria-label="${s.name}, ${s.state}">${pin}</a>`;
  }).join('\n');
  return `<svg class="map" viewBox="0 0 960 620" ${teaser ? 'role="img" aria-label="Map of the United States with six Marlowby cities joined by a dotted route: Asheville, Tucson, Duluth, Santa Fe, Savannah, and Detroit"' : 'role="group" aria-label="Map of Marlowby cities"'}>
        <path class="map__grid" d="${grid}"/>
        <path class="map__land" d="${line(pts)}Z"/>
        <path class="map__route" d="${route}"/>
${pins}
      </svg>`;
}
