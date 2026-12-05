// Makes the assembly hall's site from a floor plan drawn here as boxes (metres, south-west corner at 0,0).
// The plan is this file's; the site file is the product's own format, written through its own siteFromOccupancy.
import { writeFileSync } from "node:fs";
const lib = await import(process.argv[2]);
const out = process.argv[3];
const [W, H, RES] = [14, 9, 0.05];
const [nx, ny] = [Math.round(W / RES), Math.round(H / RES)];
const data = new Int8Array(nx * ny); // 0 free
const things = [];
const thing = (kind, x0, y0, x1, y1, name) => { box(x0, y0, x1, y1); things.push({ kind, x0, y0, x1, y1, ...(name ? { name } : {}) }); };
const box = (x0, y0, x1, y1) => {
  for (let j = Math.max(0, Math.floor(y0 / RES)); j < Math.min(ny, Math.ceil(y1 / RES)); j++)
    for (let i = Math.max(0, Math.floor(x0 / RES)); i < Math.min(nx, Math.ceil(x1 / RES)); i++) data[j * nx + i] = 100;
};
const T = 0.15;
// The hall's shell, with the loading door in the east wall.
box(0, 0, W, T); box(0, H - T, W, H); box(0, 0, T, H);
box(W - T, 0, W, 1.0); box(W - T, 2.6, W, H);
// Three machining centres along the north wall.
for (const [i, x] of [2.0, 5.0, 8.0].entries()) thing("machine", x, 7.1, x + 1.7, 8.4, `machining-${i + 1}`);
// The conveyor line through the middle of the hall.
thing("belt", 2.0, 4.7, 9.2, 5.1, "line");
// Two station tables south of the line: sorting and packing.
thing("table", 2.6, 3.5, 3.8, 4.2, "sorting"); thing("table", 6.2, 3.5, 7.4, 4.2, "packing");
// The welding cell behind its fence, open to the south.
thing("fence", 10.4, 5.6, 10.5, 8.4); thing("fence", 13.0, 5.6, 13.1, 8.4); thing("fence", 10.4, 8.3, 13.1, 8.4); thing("machine", 11.2, 6.8, 12.3, 7.6, "welder");
// Two storage racks with an aisle between them.
thing("rack", 10.2, 3.1, 13.2, 3.6, "rack-a"); thing("rack", 10.2, 4.4, 13.2, 4.9, "rack-b");
// The hall's columns.
for (const [x, y] of [[4.7, 2.0], [9.3, 2.0], [4.7, 6.2], [9.3, 6.2]]) thing("column", x - 0.15, y - 0.15, x + 0.15, y + 0.15);
// Pallets waiting by the door.
thing("pallet", 11.0, 0.5, 11.8, 1.3, "pallets");
const site = lib.siteFromOccupancy(
  { info: { width: nx, height: ny, resolution: RES, origin: { position: { x: 0, y: 0 } } }, data },
  {
    target: "plant",
    source: "plan",
    things,
    start: { x: 1.5, y: 1.5, yaw: 0 },
    places: {
      goal: { x: 11.7, y: 4.0, radius: 0.3 },
      sorting: { x: 3.2, y: 2.9, radius: 0.3 },
      packing: { x: 6.8, y: 2.9, radius: 0.3 },
      machining: { x: 5.85, y: 6.5, radius: 0.3 },
      welding: { x: 11.75, y: 6.2, radius: 0.3 },
      dock: { x: 12.9, y: 1.8, radius: 0.3 },
    },
  },
);
writeFileSync(out, JSON.stringify(site) + "\n");
console.log(JSON.stringify({ walls: site.walls.length, nx: site.nx, ny: site.ny, area: lib.siteArea(site), places: Object.keys(site.places) }));
