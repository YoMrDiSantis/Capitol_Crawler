// The Rotunda floor plan. See floor-plan.ts for how plans work.
import { createPlan, hang, plant, stand } from './floor-plan';

const art = (name: string) => `/assets/rotunda/${name}.png`;

export const rotundaPlan = createPlan({ width: 2000, height: 1800, walls: 'cream', rooms: [
  { id: 'library', floor: 'wood', wall: 130, left: 14, top: 4, right: 26, bottom: 9 },
  { id: 'library-hall', floor: 'marble', wall: 0, left: 19, top: 10, right: 21, bottom: 11 },
  { id: 'hall', floor: 'marble', wall: 100, left: 11, top: 12, right: 29, bottom: 26, corner: 4 },
  { id: 'west-wing', floor: 'marble', wall: 110, left: 1, top: 16, right: 8, bottom: 22 },
  { id: 'west-hall', floor: 'marble', wall: 90, left: 9, top: 18, right: 10, bottom: 20 },
  { id: 'east-wing', floor: 'marble', wall: 110, left: 32, top: 16, right: 39, bottom: 22 },
  { id: 'east-hall', floor: 'marble', wall: 90, left: 30, top: 18, right: 31, bottom: 20 },
  { id: 'portico', floor: 'marble', wall: 0, left: 16, top: 27, right: 24, bottom: 31 },
  { id: 'dc-path', floor: 'marble', wall: 0, left: 20, top: 32, right: 20, bottom: 33 }
], props: [
  hang('house', art('house-door'), 4, 16, 100, 105),
  hang('senate', art('senate-door'), 36, 16, 100, 105),
  // Library
  stand('armchair', art('library-armchair'), 20, 20, 5, 50, 57),
  stand('library-desk', art('library-desk'), 19, 21, 7, 155, 106, { deep: 2 }),
  stand('guide', art('guide-pedestal'), 16, 16, 7, 60, 86),
  stand('reading-desk', art('reading-desk'), 24, 25, 7, 110, 105, { deep: 2 }),
  stand('reading-chair', art('chair'), 23, 23, 7, 42, 72, { mirrored: true }),
  stand('globe', '/assets/rotunda/globe.svg', 14, 14, 4, 46, 66),
  plant('plant-library', 26, 4), plant('plant-library-door', 14, 9), plant('plant-library-corner', 26, 9),
  // Main hall
  stand('shop', art('shop-kiosk'), 14, 16, 17, 140, 150, { deep: 2 }),
  stand('bill', art('bill-lectern'), 25, 25, 17, 74, 120),
  stand('column-north-west', art('column'), 18, 18, 12, 46, 110), stand('column-north-east', art('column'), 22, 22, 12, 46, 110),
  stand('column-west-top', art('column'), 11, 11, 17, 46, 110), stand('column-west-bottom', art('column'), 11, 11, 21, 46, 110),
  stand('column-east-top', art('column'), 29, 29, 17, 46, 110), stand('column-east-bottom', art('column'), 29, 29, 21, 46, 110),
  stand('statue-1', art('statue-standing'), 16, 16, 12, 46, 120), stand('statue-2', art('statue-standing'), 24, 24, 12, 46, 120, { mirrored: true }),
  stand('statue-3', art('statue-orator'), 13, 13, 14, 60, 120), stand('statue-4', art('statue-orator'), 27, 27, 14, 60, 120, { mirrored: true }),
  stand('statue-5', art('statue-seated'), 13, 13, 24, 64, 113), stand('statue-6', art('statue-seated'), 27, 27, 24, 64, 113, { mirrored: true }),
  stand('column-south-west', art('column'), 15, 15, 26, 46, 110), stand('column-south-east', art('column'), 25, 25, 26, 46, 110),
  // House wing and Senate wing
  stand('bench-west', art('bench'), 7, 8, 16, 94, 64), stand('bench-east', art('bench'), 32, 33, 16, 94, 64),
  stand('exhibit', art('exhibit-case'), 3, 4, 21, 80, 132), stand('visitor', art('info-kiosk'), 36, 37, 21, 100, 127),
  plant('plant-west', 1, 22), plant('plant-west-hall', 8, 22), plant('plant-east', 39, 22), plant('plant-east-hall', 32, 22),
  // D.C. portico
  plant('plant-portico-west', 16, 31), plant('plant-portico-east', 24, 31),
  stand('flag-west', '/assets/house/house-flag.svg', 17, 17, 28, 48, 110), stand('flag-east', '/assets/house/house-flag.svg', 23, 23, 28, 48, 110)
] });

export const rotundaDoors = { house: { col: 4, row: 16 }, senate: { col: 36, row: 16 }, dc: { col: 20, row: 33 } };
export const benHome = { col: 2, row: 16 };
export const rotundaStart = { col: 20, row: 30 };

export const rotundaWalkers = rotundaPlan.strolls([
  { sprite: 'tourist-female', stops: [[2, 19], [6, 19], [6, 21], [2, 19]] },
  { sprite: 'tourist-male', stops: [[14, 19], [18, 15], [22, 15], [18, 23]] },
  { sprite: 'female-congresswoman-2-brown', stops: [[34, 19], [38, 18], [34, 21]] },
  { sprite: 'male-congressman-2-dark', stops: [[24, 20], [28, 19], [33, 19]] },
  { sprite: 'tourist-female', stops: [[18, 28], [18, 25], [22, 25], [22, 30]] },
  { sprite: 'male-congressman-2-light', stops: [[17, 4], [23, 4], [22, 8], [17, 8]] }
]);
