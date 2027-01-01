// Floor plan for the walkable Oval Office. See floor-plan.ts.
import { createPlan, hang, plant, stand, type Cell } from './floor-plan';

const house = (name: string) => `/assets/house/${name}`;
const rotunda = (name: string) => `/assets/rotunda/${name}`;
const white = (name: string) => `/assets/white-house/${name}.svg`;

export const ovalOfficePlan = createPlan({ width: 1200, height: 930, walls: 'cream', rooms: [
  { id: 'oval-office', floor: 'wood', wall: 150, left: 2, top: 5, right: 22, bottom: 15, corner: 3 },
  { id: 'hall-door', floor: 'marble', wall: 0, left: 11, top: 16, right: 13, bottom: 17 }
], props: [
  // Behind the desk
  hang('window-west', white('oval-window'), 7.800, 5, 140, 140, 4), hang('window-middle', white('oval-window'), 12, 5, 140, 140, 4), hang('window-east', white('oval-window'), 16.200, 5, 140, 140, 4),
  stand('flag-nation', house('house-flag.svg'), 10, 10, 5, 56, 124), stand('flag-president', white('flag-president'), 14, 14, 5, 56, 124),
  stand('president-chair', white('president-chair'), 12, 12, 6, 60, 84), stand('desk', white('resolute-desk'), 10, 14, 8, 250, 90, { deep: 2 }),
  stand('clock', white('grandfather-clock'), 5, 5, 5, 48, 122), stand('bookcase', house('house-bookshelf.png'), 19, 19, 5, 66, 116),
  // Around the rug
  stand('sofa-west', white('sofa-side'), 7, 7, 13, 68, 152, { deep: 3 }), stand('sofa-east', white('sofa-side'), 17, 17, 13, 68, 152, { deep: 3, mirrored: true }),
  stand('armchair-west', rotunda('library-armchair.png'), 3, 3, 10, 58, 78), stand('globe', rotunda('globe.svg'), 3, 3, 12, 50, 72),
  stand('bust', house('house-pedestal.png'), 21, 21, 12, 46, 66),
  stand('ledger', white('campaign-ledger'), 19, 19, 8, 88, 108),
  plant('plant-west', 3, 7), plant('plant-east', 21, 7), plant('plant-south-west', 5, 15), plant('plant-south-east', 19, 15)
] });
export const ovalOfficeStart: Cell = { col: 12, row: 15 };
export const ovalOfficeExit: Cell = { col: 12, row: 17 };

// The President keeps to the desk end and Sutton to the sofa end, so they never block each other.
const [president, sutton] = ovalOfficePlan.strolls([
  { sprite: 'president-disantis', stops: [[12, 9], [8, 8], [12, 5], [16, 8], [14, 10], [10, 10]] },
  { sprite: 'sutton-disantis', stops: [[14, 12], [10, 13], [5, 12], [9, 14], [15, 14], [19, 12]] }
]);
export const ovalOfficeFamily = { president, sutton };
