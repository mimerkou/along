/* along. — map generator. Run from a scratch folder with: npm i world-atlas@2 topojson-client topojson-simplify d3-geo
   then: node build.mjs 0.03 ../../shared/world.js  (0.03 = simplification weight, ~187KB / 66KB gzip) */
import fs from 'fs';
import * as topo from 'topojson-client';
import * as simp from 'topojson-simplify';
import { geoEqualEarth, geoPath, geoGraticule } from 'd3-geo';
const minW = +process.argv[2], out = process.argv[3];
const W = 1000, H = 520;
const proj = geoEqualEarth().fitExtent([[0, 0], [W, H]], { type: 'Sphere' });
let c = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
c = simp.presimplify(c); c = simp.simplify(c, minW);
const landF = topo.merge(c, c.objects.countries.geometries);
landF.coordinates = landF.coordinates.filter(poly => !poly[0].every(p => p[1] < -58));
const area = topo.feature(c, c.objects.countries).features;
const borders = topo.mesh(c, c.objects.countries, (a, b) => a !== b);
const p = geoPath(proj).digits(1);
const d = { land: p(landF), borders: p(borders), grat: p(geoGraticule().step([20, 20])()), sphere: p({ type: 'Sphere' }) };
const meta = { W, H, k: +proj.scale().toFixed(4), tx: proj.translate()[0], ty: proj.translate()[1] };
const js = `/* along. — world cartography, generated (tools/map/build.mjs); do not edit by hand.
   Natural Earth 1:50m (public domain) via world-atlas@2, simplified; Equal Earth projection; Antarctica omitted. */
window.ALONG_WORLD = ${JSON.stringify({ ...meta, ...d })};\n`;
fs.writeFileSync(out, js);
console.log(minW, Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.length])), (js.length / 1024).toFixed(0) + 'KB');
