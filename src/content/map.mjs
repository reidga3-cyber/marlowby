// map.mjs — draws the U.S. map from code.
// OUTLINE is a list of [longitude, latitude] points, plotted with Claude Code, around
// the lower 48 states. project() flattens the globe using the Albers equal-
// area formula, the projection most printed U.S. maps use. City pins go
// through the same formula, so they always land in the right place.

// Plotted clockwise from Cape Flattery, Washington. More points
// sit where the coast is busy (Florida, the Great Lakes, the Northeast).
const OUTLINE = [
  // Pacific Northwest and the 49th parallel
  [-124.72,48.38],[-124.0,48.17],[-123.1,48.12],[-122.76,48.14],[-122.45,48.0],[-122.6,48.5],[-122.5,48.75],[-122.75,49.0],
  [-95.15,49.0],[-95.15,49.38],[-94.82,49.32],[-94.6,48.72],[-93.8,48.52],[-93.4,48.6],[-92.6,48.45],[-92.0,48.35],[-91.4,48.06],[-90.8,48.1],[-90.0,48.1],[-89.6,48.0],
  // Lake Superior: Minnesota's north shore, then the south shore and Keweenaw
  [-90.3,47.75],[-91.3,47.2],[-92.1,46.75],[-91.9,46.68],[-91.2,46.85],[-90.8,46.95],[-90.4,46.57],[-89.9,46.65],[-89.2,46.83],[-88.6,47.15],[-88.2,47.42],[-87.85,47.47],
  [-88.2,47.1],[-88.45,46.8],[-88.0,46.9],[-87.6,46.5],[-87.0,46.48],[-86.6,46.42],[-86.0,46.67],[-85.0,46.76],[-85.0,46.5],[-84.6,46.48],[-84.35,46.5],[-84.1,46.25],[-83.6,46.1],
  // Upper Peninsula's south shore, Green Bay, and Door County
  [-84.4,45.98],[-84.73,45.85],[-85.4,46.08],[-85.9,45.97],[-86.5,45.75],[-86.9,45.75],[-87.05,45.75],[-87.6,45.1],[-88.0,44.52],[-87.65,44.8],[-87.3,45.1],[-86.85,45.4],
  // Lake Michigan, down Wisconsin and up Michigan's west coast
  [-87.15,45.0],[-87.4,44.6],[-87.55,44.25],[-87.7,43.75],[-87.9,43.05],[-87.8,42.5],[-87.65,41.9],[-87.5,41.65],[-87.2,41.62],[-86.75,41.75],[-86.5,42.1],[-86.25,42.4],[-86.2,42.8],
  [-86.45,43.6],[-86.5,44.0],[-86.25,44.5],[-86.05,44.85],[-85.6,45.2],[-85.6,44.8],[-85.45,45.0],[-85.25,45.3],[-84.95,45.4],[-85.05,45.6],[-84.75,45.78],
  // Lake Huron, Saginaw Bay and the Thumb, Detroit River, Lake Erie
  [-84.2,45.6],[-83.45,45.33],[-83.35,45.05],[-83.3,44.6],[-83.5,44.25],[-83.9,43.95],[-83.9,43.6],[-83.55,43.75],[-83.2,44.0],[-82.95,44.05],[-82.6,43.9],[-82.45,43.4],[-82.43,43.0],
  [-82.5,42.6],[-82.85,42.5],[-83.1,42.25],[-83.15,42.05],[-83.45,41.73],[-82.9,41.55],[-82.7,41.45],[-82.0,41.48],[-81.7,41.5],[-81.0,41.85],[-80.5,41.98],[-80.1,42.15],[-79.76,42.27],[-78.9,42.9],
  // Lake Ontario and the St. Lawrence, then New England's northern border
  [-79.05,43.26],[-78.5,43.37],[-77.6,43.25],[-77.0,43.27],[-76.5,43.47],[-76.2,43.55],[-76.2,43.9],[-76.35,44.1],[-75.8,44.4],[-75.3,44.85],[-74.75,45.0],[-73.35,45.01],[-71.5,45.01],
  [-71.1,45.3],[-70.85,45.24],[-70.25,45.9],[-70.0,46.7],[-69.25,47.45],[-68.9,47.2],[-68.3,47.35],[-67.8,47.07],[-67.79,45.95],[-67.78,45.68],[-67.2,45.18],[-66.98,44.9],
  // Maine to Cape Cod
  [-67.2,44.65],[-67.6,44.5],[-68.2,44.4],[-68.8,44.45],[-69.1,44.05],[-69.5,43.9],[-70.1,43.7],[-70.55,43.3],[-70.75,43.08],[-70.85,42.87],[-70.6,42.65],[-70.95,42.45],[-71.05,42.3],
  [-70.66,41.95],[-70.52,41.77],[-70.05,41.77],[-70.08,42.03],[-70.2,42.07],[-70.0,42.03],[-69.94,41.85],[-69.95,41.67],[-70.3,41.62],[-70.65,41.53],[-70.95,41.6],
  // Rhode Island, Connecticut, Long Island, New Jersey
  [-71.12,41.5],[-71.4,41.45],[-71.85,41.32],[-72.35,41.27],[-72.9,41.25],[-73.6,41.0],[-73.8,40.85],[-72.6,40.98],[-71.86,41.07],[-72.5,40.85],[-73.4,40.6],[-73.95,40.57],
  [-74.0,40.43],[-74.05,40.0],[-74.25,39.5],[-74.6,39.2],[-74.95,38.93],[-75.05,39.2],[-75.55,39.55],[-75.4,39.25],[-75.1,38.8],
  // Delmarva, Chesapeake Bay, and the Outer Banks
  [-75.05,38.45],[-75.2,38.0],[-75.6,37.55],[-75.95,37.12],[-76.0,37.6],[-75.85,38.05],[-76.25,38.6],[-76.1,38.95],[-76.4,39.35],[-76.45,38.9],[-76.4,38.35],[-76.3,38.0],[-76.35,37.6],
  [-76.3,37.1],[-76.0,36.92],[-75.9,36.55],[-75.55,35.8],[-75.47,35.25],[-76.0,35.1],[-76.55,34.65],[-77.4,34.5],[-77.95,33.85],[-78.6,33.87],[-79.15,33.3],[-79.9,32.75],[-80.4,32.5],
  // Georgia and the Florida peninsula
  [-80.85,32.05],[-81.15,31.55],[-81.45,30.7],[-81.4,30.3],[-81.25,29.8],[-81.0,29.25],[-80.6,28.6],[-80.55,28.0],[-80.2,27.2],[-80.05,26.6],[-80.1,25.8],[-80.35,25.25],[-80.8,25.15],
  [-81.1,25.35],[-81.4,25.85],[-81.8,26.1],[-82.05,26.5],[-82.25,26.85],[-82.6,27.4],[-82.85,27.85],[-82.65,28.45],[-82.7,28.85],[-83.05,29.15],[-83.4,29.65],[-83.85,30.05],[-84.35,30.05],
  // The Gulf Coast and the Mississippi Delta
  [-84.9,29.75],[-85.35,29.7],[-85.55,30.0],[-85.9,30.2],[-86.5,30.4],[-87.25,30.33],[-87.75,30.25],[-88.0,30.68],[-88.15,30.35],[-88.55,30.35],[-89.35,30.33],[-89.65,30.2],[-89.75,29.9],
  [-89.4,29.6],[-89.2,29.3],[-89.15,29.0],[-89.4,29.0],[-89.7,29.3],[-90.1,29.15],[-90.45,29.07],[-90.85,29.1],[-91.3,29.3],[-91.85,29.55],[-92.3,29.55],[-93.2,29.78],[-93.85,29.7],
  [-94.6,29.45],[-94.8,29.3],[-95.3,28.95],[-96.0,28.6],[-96.65,28.3],[-97.05,27.9],[-97.3,27.4],[-97.4,26.8],[-97.15,25.96],
  // The Rio Grande and the Mexican border
  [-97.5,25.88],[-98.2,26.1],[-98.75,26.35],[-99.1,26.55],[-99.5,27.5],[-99.9,27.8],[-100.3,28.3],[-100.65,29.1],[-101.0,29.4],[-101.65,29.75],[-102.3,29.88],[-102.7,29.7],[-103.0,29.05],
  [-103.4,29.05],[-104.0,29.35],[-104.55,29.75],[-104.9,30.3],[-105.45,30.9],[-106.0,31.4],[-106.5,31.78],[-108.2,31.78],[-108.2,31.33],[-111.07,31.33],[-114.82,32.49],[-114.72,32.72],[-117.12,32.53],
  // The Pacific coast, back to the start
  [-117.3,33.05],[-117.9,33.6],[-118.3,33.75],[-118.5,34.0],[-118.9,34.03],[-119.25,34.15],[-119.7,34.4],[-120.47,34.45],[-120.65,34.95],[-120.75,35.25],[-121.3,35.65],[-121.9,36.3],
  [-121.95,36.6],[-121.85,36.95],[-122.4,37.2],[-122.5,37.75],[-123.0,38.0],[-123.7,38.9],[-123.8,39.4],[-124.35,40.25],[-124.15,40.8],[-124.1,41.5],[-124.2,42.0],[-124.55,42.8],
  [-124.15,43.4],[-124.1,44.5],[-123.95,45.5],[-123.95,46.2],[-124.05,46.6],[-124.15,47.0],[-124.35,47.6],[-124.65,48.0],
];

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
const r1 = (v) => +v.toFixed(1);

// Smooth closed outline: a Catmull-Rom spline through every point, written
// as SVG cubic curves. Each curve's handles point along the line from the
// previous point to the next one, so coastlines bend instead of zig-zagging.
function smooth(pts) {
  const P = pts.map((p) => project(...p)), n = P.length;
  let d = `M${P[0].join(' ')}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [P[(i - 1 + n) % n], P[i], P[(i + 1) % n], P[(i + 2) % n]];
    const c1 = [r1(p1[0] + (p2[0] - p0[0]) / 6), r1(p1[1] + (p2[1] - p0[1]) / 6)];
    const c2 = [r1(p2[0] - (p3[0] - p1[0]) / 6), r1(p2[1] - (p3[1] - p1[1]) / 6)];
    d += `C${c1.join(' ')} ${c2.join(' ')} ${p2.join(' ')}`;
  }
  return d + 'Z';
}

// A tiny Marlowby box (drawn at about 24px) that rides along the route.
// The outer group is moved along the road; the inner one pops in and out.
const COURIER = '<g class="map__courier" aria-hidden="true"><g class="map__courier-box"><ellipse class="map__courier-shadow" cx="0" cy="13" rx="13" ry="4"/><path d="M0-3 13-9V5L0 11Z" fill="#244536"/><path d="M0-3-13-9V5L0 11Z" fill="#163027"/><path d="M0-15 13-9 0-3-13-9Z" fill="#36614c"/><path d="M-6.5-12 6.5-6M0-15v12" stroke="#d9bc80" stroke-width="1.6"/><path d="M0-3V11" stroke="#b8975a" stroke-width="0.8"/></g></g>';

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
  // One gentle curve ("leg") from each stop to the next
  const legs = at.slice(1).map(([x, y], i) => {
    const [a, b] = at[i];
    return `M${a} ${b}Q${r1((a + x) / 2)} ${r1((b + y) / 2 - 46)} ${x} ${y}`;
  });
  const pins = STOPS.map((s, i) => {
    const [x, y] = at[i], season = s.no.startsWith('P') ? 'pilot' : 'season';
    // shadow on the ground, then the pin itself (which drops in), then the name
    const pin = `<circle class="map__hit" r="34"/><ellipse class="map__shadow" cy="16" rx="13" ry="4.5"/><g class="map__pin"><circle class="map__pulse" r="15"/><circle class="map__ring" r="15"/><circle class="map__dot" r="10"/><text class="map__no" y="4">${s.no}</text></g><text class="map__label" paint-order="stroke" x="${s.dx}" y="${s.dy}" text-anchor="${s.anchor}">${s.name}</text>`;
    return teaser
      ? `        <g class="map__stop map__stop--${season}" transform="translate(${x} ${y})">${pin}</g>`
      : `        <a class="map__stop map__stop--${season}" href="#${s.slug}" data-city="${s.slug}" data-season="${season}" transform="translate(${x} ${y})" aria-label="${s.name}, ${s.state}">${pin}</a>`;
  }).join('\n');
  // The dotted route shows through a mask made of the legs. Without JavaScript
  // the mask is fully drawn; route-map.js "draws" each leg of the mask in turn.
  return `<div class="map-stage" data-route-map>
      <svg class="map" viewBox="0 0 960 620" ${teaser ? 'role="img" aria-label="Map of the United States with six Marlowby cities joined by a dotted route: Asheville, Tucson, Duluth, Santa Fe, Savannah, and Detroit"' : 'role="group" aria-label="Map of Marlowby cities"'}>
        <defs><mask id="route-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="620">${legs.map((d) => `<path class="map__leg" d="${d}"/>`).join('')}</mask></defs>
        <path class="map__grid" d="${grid}"/>
        <path class="map__land" d="${smooth(pts)}"/>
        <path class="map__route" d="${legs.join('')}" mask="url(#route-mask)"/>
${pins}
        ${COURIER}
      </svg>
      </div>`;
}
