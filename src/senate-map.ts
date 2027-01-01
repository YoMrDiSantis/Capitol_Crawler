// Floor plans for the Senate chamber, the Archives, and the Capitol Subway. See floor-plan.ts.
import { createPlan, hang, plant, stand, type Cell, type Prop } from './floor-plan';

const house = (name: string) => `/assets/house/${name}`;
const rotunda = (name: string) => `/assets/rotunda/${name}.png`;
const senate = (name: string) => `/assets/senate/${name}.svg`;
const subway = (name: string) => `/assets/subway/${name}.svg`;

// ---- Senate chamber ----
const center: Cell = { col: 28, row: 7 };
/** A tile on the half circle around the rostrum. Angle 0 is due east, 90 is the center aisle. */
const around = (radius: number, angle: number): Cell => ({
  col: Math.round(center.col + radius * Math.cos(angle * Math.PI / 180)),
  row: Math.round(center.row + radius * Math.sin(angle * Math.PI / 180))
});
// One hundred desks, one for each senator, in five arcs split by the center aisle.
const desks: Prop[] = [[6.5, 6], [9, 8], [11.5, 10], [14, 12], [16.5, 14]].flatMap(([radius, perSide]) => {
  const aisle = Math.asin(1.7 / radius) * 180 / Math.PI;
  return Array.from({ length: perSide }, (_, index) => {
    const { col, row } = around(radius, 11 + index * (90 - aisle - 11) / (perSide - 1));
    return [col, center.col * 2 - col].map((at) => stand(`desk-${at}-${row}`, senate('desk'), at, at, row, 48, 52));
  }).flat();
});

export const senatePlan = createPlan({ width: 2800, height: 1880, walls: 'cream', rooms: [
  { id: 'chamber', floor: 'carpet', wall: 130, left: 9, top: 5, right: 47, bottom: 27, corner: 5 },
  { id: 'west-lobby', floor: 'marble', wall: 120, left: 1, top: 12, right: 6, bottom: 19 },
  { id: 'west-hall', floor: 'marble', wall: 90, left: 7, top: 15, right: 8, bottom: 17 },
  { id: 'east-lobby', floor: 'marble', wall: 120, left: 50, top: 12, right: 55, bottom: 19 },
  { id: 'east-hall', floor: 'marble', wall: 90, left: 48, top: 15, right: 49, bottom: 17 },
  { id: 'south-hall', floor: 'marble', wall: 0, left: 26, top: 28, right: 30, bottom: 30 },
  { id: 'south-lobby', floor: 'marble', wall: 120, left: 17, top: 31, right: 39, bottom: 34 },
  { id: 'exit', floor: 'marble', wall: 0, left: 27, top: 35, right: 29, bottom: 36 }
], props: [
  { ...stand('rostrum', house('house-rostrum.svg'), 23, 33, 7, 552, 168, { deep: 3 }) },
  stand('senate-clerk', house('house-table-papers.svg'), 27, 29, 9, 144, 96),
  ...desks,
  stand('senate-papers', house('house-table-briefing.svg'), 18, 20, 26, 144, 96),
  stand('senate-ledger', house('house-table-ledger.svg'), 36, 38, 26, 144, 96),
  stand('flag-west', house('house-flag.svg'), 21, 21, 5, 48, 110), stand('flag-east', house('house-flag.svg'), 35, 35, 5, 48, 110),
  hang('window-1', house('house-window.svg'), 16, 5, 72, 84, 22), hang('painting-1', house('house-painting-capitol.svg'), 18.5, 5, 72, 72, 30),
  hang('painting-2', house('house-painting-portrait.svg'), 37.5, 5, 72, 72, 30), hang('window-2', house('house-window.svg'), 40, 5, 72, 84, 22),
  stand('statue-1', rotunda('statue-standing'), 13, 13, 6, 46, 120), stand('statue-2', rotunda('statue-standing'), 43, 43, 6, 46, 120, { mirrored: true }),
  stand('statue-3', rotunda('statue-orator'), 10, 10, 9, 60, 120), stand('statue-4', rotunda('statue-orator'), 46, 46, 9, 60, 120, { mirrored: true }),
  stand('column-west-top', rotunda('column'), 9, 9, 14, 46, 110), stand('column-west-bottom', rotunda('column'), 9, 9, 18, 46, 110),
  stand('column-east-top', rotunda('column'), 47, 47, 14, 46, 110), stand('column-east-bottom', rotunda('column'), 47, 47, 18, 46, 110),
  stand('column-south-west', rotunda('column'), 25, 25, 27, 46, 110), stand('column-south-east', rotunda('column'), 31, 31, 27, 46, 110),
  // West lobby
  hang('archive', senate('stairs-down'), 2, 12, 100, 110), hang('senate-board-west', senate('board'), 5, 12, 100, 72, 24),
  stand('bench-west', rotunda('bench'), 2, 3, 19, 94, 64), plant('plant-west', 1, 19), plant('plant-west-hall', 6, 19),
  // East lobby
  hang('overtime', senate('stairs-down'), 54, 12, 100, 110), hang('senate-board-east', senate('board'), 51, 12, 100, 72, 24),
  stand('bench-east', rotunda('bench'), 53, 54, 19, 94, 64), plant('plant-east', 55, 19), plant('plant-east-hall', 50, 19),
  // South lobby
  hang('leadership', rotunda('senate-door'), 36, 31, 100, 105), hang('painting-3', house('house-painting-capitol.svg'), 20, 31, 72, 72, 30), hang('painting-4', house('house-painting-portrait.svg'), 23, 31, 72, 72, 30), hang('painting-5', house('house-painting-portrait.svg'), 33, 31, 72, 72, 30),
  stand('bench-south-west', rotunda('bench'), 21, 22, 34, 94, 64), stand('bench-south-east', rotunda('bench'), 34, 35, 34, 94, 64),
  stand('statue-5', rotunda('statue-seated'), 18, 18, 31, 64, 113), stand('statue-6', rotunda('statue-seated'), 38, 38, 31, 64, 113, { mirrored: true }),
  plant('plant-south-west', 17, 34), plant('plant-south-east', 39, 34)
] });
export const senateStart: Cell = { col: 28, row: 33 };
export const senateDoors: Record<string, Cell> = { archive: { col: 2, row: 12 }, overtime: { col: 54, row: 12 }, leadership: { col: 36, row: 31 }, rotunda: { col: 28, row: 36 }, 'senate-board-west': { col: 5, row: 12 }, 'senate-board-east': { col: 51, row: 12 } };

/** The nearest open tile to a spot on the half circle. */
function openNear(radius: number, angle: number): Cell {
  const wanted = around(radius, angle);
  const choices = [-1, 0, 1].flatMap((row) => [-1, 0, 1].map((col) => ({ col: wanted.col + col, row: wanted.row + row })));
  return choices.filter((cell) => senatePlan.isOpen(cell.col, cell.row))
    .sort((a, b) => Math.hypot(a.col - wanted.col, a.row - wanted.row) - Math.hypot(b.col - wanted.col, b.row - wanted.row))[0];
}
// Senators stand between the arcs on their own side of the center aisle.
export const senatorCells: Record<string, Cell> = {
  'regina-alvarez': openNear(7.8, 125), 'walt-iverson': openNear(10.3, 160), 'eleanor-vance': openNear(12.8, 118), 'corinne-vasquez': openNear(15.3, 150), 'augustus-kane': openNear(18.2, 125),
  'bee-nakamura': openNear(7.8, 55), 'roland-fitch': openNear(10.3, 20), 'del-ashworth': openNear(12.8, 62), 'priya-okafor-lin': openNear(15.3, 30), 'lucia-marchetti': openNear(18.2, 55)
};
export const senateStaff: Record<string, Cell> = { 'senate-staff': { col: 24, row: 9 }, 'senate-page': { col: 32, row: 9 } };
export const senateWalkers = senatePlan.strolls([
  { sprite: 'male-congressman-1-medium', stops: [[28, 11], [28, 24], [24, 26], [28, 18]] },
  { sprite: 'female-congresswoman-2-tan', stops: [[15, 26], [28, 25], [41, 25], [28, 25]] },
  { sprite: 'male-congressman-2-brown', stops: [[10, 16], [3, 15], [4, 18]] },
  { sprite: 'female-congresswoman-1-light', stops: [[46, 16], [53, 15], [52, 18]] },
  { sprite: 'male-congressman-1-dark', stops: [[22, 8], [16, 6], [20, 7]] },
  { sprite: 'female-congresswoman-2-dark', stops: [[34, 8], [40, 6], [36, 7]] },
  { sprite: 'tourist-male', stops: [[19, 33], [25, 32], [32, 33]] },
  { sprite: 'male-congressman-2-light', stops: [[37, 32], [30, 33], [28, 29]] }
]);

// ---- Archives ----
const shelf = (col: number, row: number) => stand(`shelf-${col}-${row}`, house('house-bookshelf.png'), col, col, row, 58, 103);
export const archivePlan = createPlan({ width: 1100, height: 760, walls: 'brick', rooms: [
  { id: 'archive', floor: 'stone', wall: 130, left: 1, top: 4, right: 20, bottom: 13 }
], props: [
  hang('exit', senate('stairs-up'), 2, 4, 100, 110),
  ...[7, 10].flatMap((row) => [5, 6, 7, 8, 11, 12, 13, 14].map((col) => shelf(col, row))),
  stand('desk', rotunda('reading-desk'), 5, 6, 13, 110, 105), stand('chair', rotunda('chair'), 4, 4, 13, 42, 72, { mirrored: true }),
  stand('briefing', senate('briefing'), 18, 18, 9, 60, 72),
  stand('boxes-1', senate('boxes'), 20, 20, 4, 54, 61), stand('boxes-2', senate('boxes'), 19, 19, 4, 54, 61), stand('boxes-3', senate('boxes'), 1, 1, 9, 54, 61), stand('boxes-4', senate('boxes'), 20, 20, 13, 54, 61),
  stand('globe', '/assets/rotunda/globe.svg', 16, 16, 4, 46, 66), stand('case', rotunda('exhibit-case'), 12, 13, 13, 72, 119), stand('pedestal', rotunda('guide-pedestal'), 9, 9, 4, 54, 78)
] });
export const archiveStart: Cell = { col: 2, row: 6 };

// ---- Capitol Subway ----
const pillars = [15, 21, 27, 33, 39].map((col) => stand(`pillar-${col}`, subway('pillar'), col, col, 10, 44, 154));
const lockers = [5, 7].map((col) => stand(`lockers-${col}`, house('house-lockers.svg'), col, col + 1, 4, 96, 96));
export const subwayPlan = createPlan({ width: 2300, height: 900, walls: 'tile', rooms: [
  { id: 'concourse', floor: 'terrazzo', wall: 120, left: 1, top: 4, right: 9, bottom: 16 },
  { id: 'platform', floor: 'terrazzo', wall: 0, left: 10, top: 8, right: 44, bottom: 13 }
], props: [
  hang('exit', senate('stairs-up'), 2, 4, 100, 110), ...lockers,
  stand('map-concourse', subway('map'), 4, 4, 4, 60, 80),
  stand('coats', house('house-coat-rack.svg'), 1, 1, 8, 46, 92), stand('sofa', house('house-sofa-blue.svg'), 1, 3, 16, 144, 64),
  stand('cooler', house('house-water-cooler.svg'), 9, 9, 16, 44, 88), stand('phone', house('house-phone-booth.svg'), 7, 7, 16, 48, 96),
  ...pillars,
  ...[18, 30, 42].map((col) => stand(`bench-${col}`, subway('bench'), col - 1, col, 10, 96, 48)),
  stand('map-platform', subway('map'), 24, 24, 10, 60, 80), stand('map-platform-east', subway('map'), 36, 36, 10, 60, 80),
  stand('bin-1', subway('bin'), 16, 16, 10, 34, 48), stand('bin-2', subway('bin'), 34, 34, 10, 34, 48)
] });
export const subwayStart: Cell = { col: 5, row: 9 };
// The two Senate staff contacts. The staffer wanders the Cloakroom and the intern wanders Press Row, clear of the rogue senators.
const [staffer, intern] = subwayPlan.strolls([
  { sprite: 'cloakroom-staffer', stops: [[3, 12], [3, 6], [8, 7], [7, 14]] },
  { sprite: 'press-row-intern', stops: [[12, 10], [18, 11], [19, 12], [13, 12]] }
]);
export const scoutStaff: Record<'augustus-kane' | 'lucia-marchetti', { sprite: string; route: Cell[] }> = { 'augustus-kane': staffer, 'lucia-marchetti': intern };
export const rogueCells: Cell[] = [[14, 8], [20, 9], [26, 8], [32, 9], [38, 8], [17, 13], [23, 12], [29, 13], [35, 12], [43, 12]].map(([col, row]) => ({ col, row }));
export const subwayWalkers = subwayPlan.strolls([
  { sprite: 'tourist-female', stops: [[11, 12], [22, 13], [12, 13]] },
  { sprite: 'male-congressman-1-tan', stops: [[41, 11], [28, 11], [36, 13]] },
  { sprite: 'female-congresswoman-1-dark', stops: [[7, 7], [6, 13], [13, 12]] },
  { sprite: 'male-congressman-2-medium', stops: [[25, 11], [19, 8], [31, 8]] }
]);
