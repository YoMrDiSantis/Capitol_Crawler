// Floor plan for the West Wing of the White House. See floor-plan.ts.
import { createPlan, hang, plant, stand, type Cell } from './floor-plan';

const house = (name: string) => `/assets/house/${name}`;
const rotunda = (name: string) => `/assets/rotunda/${name}`;
const white = (name: string) => `/assets/white-house/${name}.svg`;

export const westWingPlan = createPlan({ width: 2400, height: 1580, walls: 'cream', rooms: [
  { id: 'oval-lobby', floor: 'carpet', wall: 135, left: 16, top: 5, right: 32, bottom: 10, corner: 2 },
  { id: 'oval-hall', floor: 'marble', wall: 0, left: 22, top: 11, right: 26, bottom: 13 },
  { id: 'cross-hall', floor: 'marble', wall: 125, left: 2, top: 14, right: 46, bottom: 18 },
  { id: 'lobby-hall', floor: 'marble', wall: 0, left: 22, top: 19, right: 26, bottom: 22 },
  { id: 'lobby', floor: 'marble', wall: 120, left: 16, top: 23, right: 32, bottom: 28 },
  { id: 'west-door', floor: 'marble', wall: 0, left: 7, top: 19, right: 8, bottom: 22 },
  { id: 'west-parlor', floor: 'wood', wall: 120, left: 2, top: 23, right: 13, bottom: 28 },
  { id: 'east-door', floor: 'marble', wall: 0, left: 40, top: 19, right: 41, bottom: 22 },
  { id: 'east-parlor', floor: 'wood', wall: 120, left: 35, top: 23, right: 46, bottom: 28 },
  { id: 'exit', floor: 'marble', wall: 0, left: 23, top: 29, right: 25, bottom: 30 }
], props: [
  // Outside the Oval Office
  hang('oval', white('oval-door'), 24, 5, 160, 124),
  stand('flag-oval-west', house('house-flag.svg'), 21, 21, 5, 48, 110), stand('flag-oval-east', house('house-flag.svg'), 27, 27, 5, 48, 110),
  hang('portrait-oval-west', house('house-painting-portrait.svg'), 19.5, 5, 66, 66, 36), hang('portrait-oval-east', house('house-painting-portrait.svg'), 28.5, 5, 66, 66, 36),
  stand('secretary-desk', rotunda('library-desk.png'), 28, 30, 8, 150, 110), stand('oval-sofa', house('house-sofa-blue.svg'), 17, 19, 8, 144, 64),
  plant('plant-oval-west', 18, 10), plant('plant-oval-east', 30, 10),
  // The long hall
  hang('press', white('door'), 7, 14, 100, 110), hang('office-a', white('door'), 15, 14, 100, 110), hang('prep', white('door'), 33, 14, 100, 110), hang('office-b', white('door'), 41, 14, 100, 110),
  hang('hall-window-1', house('house-window.svg'), 3.5, 14, 72, 84, 22), hang('hall-painting-1', house('house-painting-capitol.svg'), 11, 14, 72, 72, 30), hang('hall-portrait-1', house('house-painting-portrait.svg'), 19, 14, 72, 72, 30),
  hang('hall-portrait-2', house('house-painting-portrait.svg'), 29, 14, 72, 72, 30), hang('hall-painting-2', house('house-painting-capitol.svg'), 37, 14, 72, 72, 30), hang('hall-window-2', house('house-window.svg'), 44.500, 14, 72, 84, 22),
  stand('hall-column-1', rotunda('column.png'), 21, 21, 14, 46, 110), stand('hall-column-2', rotunda('column.png'), 27, 27, 14, 46, 110),
  stand('hall-pedestal-1', house('house-pedestal.png'), 10, 10, 14, 46, 66), stand('hall-pedestal-2', house('house-pedestal.png'), 38, 38, 14, 46, 66),
  stand('hall-bench-1', rotunda('bench.png'), 11, 12, 18, 94, 64), stand('hall-bench-2', rotunda('bench.png'), 36, 37, 18, 94, 64),
  plant('plant-hall-1', 2, 18), plant('plant-hall-2', 46, 18), plant('plant-hall-3', 18, 18), plant('plant-hall-4', 30, 18),
  // Lobby
  stand('guard-desk', white('guard-desk'), 18, 20, 25, 144, 96), hang('lobby-window-1', house('house-window.svg'), 17.500, 23, 72, 84, 20), hang('lobby-portrait', house('house-painting-portrait.svg'), 20, 23, 66, 66, 32),
  hang('lobby-painting', house('house-painting-capitol.svg'), 28, 23, 72, 72, 28), hang('lobby-window-2', house('house-window.svg'), 30.500, 23, 72, 84, 20),
  stand('lobby-sofa', house('house-sofa.svg'), 29, 31, 28, 144, 64), stand('lobby-case', rotunda('exhibit-case.png'), 31, 32, 24, 72, 119), stand('lobby-coats', house('house-coat-rack.svg'), 16, 16, 28, 46, 92),
  stand('lobby-column-1', rotunda('column.png'), 21, 21, 28, 46, 110), stand('lobby-column-2', rotunda('column.png'), 27, 27, 28, 46, 110), plant('plant-lobby', 32, 28),
  // West parlor, a sitting room with a fireplace
  stand('fireplace-west', white('fireplace'), 4, 6, 23, 144, 120), hang('parlor-portrait', house('house-painting-portrait.svg'), 3, 23, 60, 60, 38), hang('parlor-window', house('house-window.svg'), 10, 23, 72, 84, 20),
  stand('shelf-1', house('house-bookshelf.png'), 12, 12, 23, 58, 103), stand('shelf-2', house('house-bookshelf.png'), 13, 13, 23, 58, 103),
  stand('armchair-1', rotunda('library-armchair.png'), 3, 3, 26, 58, 78), stand('armchair-2', rotunda('library-armchair.png'), 7, 7, 26, 58, 78, { mirrored: true }),
  stand('parlor-sofa', house('house-sofa-blue.svg'), 10, 12, 28, 144, 64), stand('globe', rotunda('globe.svg'), 13, 13, 25, 46, 66), plant('plant-west', 2, 28),
  // East parlor, a waiting room with coffee
  stand('fireplace-east', white('fireplace'), 42, 44, 23, 144, 120), hang('waiting-portrait', house('house-painting-portrait.svg'), 45.500, 23, 60, 60, 38), hang('waiting-window', house('house-window.svg'), 38.500, 23, 72, 84, 20),
  stand('shelf-3', house('house-bookshelf.png'), 35, 35, 23, 58, 103), stand('shelf-4', house('house-bookshelf.png'), 36, 36, 23, 58, 103),
  stand('armchair-3', rotunda('library-armchair.png'), 41, 41, 26, 58, 78), stand('armchair-4', rotunda('library-armchair.png'), 45, 45, 26, 58, 78, { mirrored: true }),
  stand('waiting-sofa', house('house-sofa-blue.svg'), 36, 38, 28, 144, 64), stand('cooler', house('house-water-cooler.svg'), 46, 46, 25, 44, 88), plant('plant-east', 46, 28)
] });
export const westWingStart: Cell = { col: 24, row: 27 };
export const westWingDoors: Record<'oval' | 'press' | 'prep' | 'office-a' | 'office-b' | 'exit', Cell> = {
  oval: { col: 24, row: 5 }, press: { col: 7, row: 14 }, 'office-a': { col: 15, row: 14 }, prep: { col: 33, row: 14 }, 'office-b': { col: 41, row: 14 }, exit: { col: 24, row: 30 }
};
export const westWingStaff: Record<'secretary' | 'officer' | 'note', Cell> = { secretary: { col: 27, row: 8 }, officer: { col: 21, row: 25 }, note: { col: 25, row: 16 } };
export const westWingWalkers = westWingPlan.strolls([
  { sprite: 'male-congressman-1-medium', stops: [[4, 16], [15, 15], [20, 17]] },
  { sprite: 'female-congresswoman-1-tan', stops: [[44, 16], [33, 15], [28, 17]] },
  { sprite: 'female-congresswoman-2-dark', stops: [[24, 9], [24, 15], [40, 17]] },
  { sprite: 'male-congressman-2-light', stops: [[8, 25], [7, 17], [16, 17]] },
  { sprite: 'female-congresswoman-2-medium', stops: [[39, 25], [41, 17], [34, 17]] },
  { sprite: 'tourist-male', stops: [[28, 26], [23, 25], [29, 25]] }
]);
