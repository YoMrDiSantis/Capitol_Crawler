import { dcMapRects, dcRiverTiles, type DcMapRect } from './dc-overworld-layout';

// Geometry for the D.C. map, in 48px tiles. Art, collision, and "press E" range all read from
// here so a building is always solid exactly where it is drawn.
export type Tile = { col: number; row: number };
export type Box = { x: number; y: number; width: number; height: number };
export type Road = Box & { id: string; horizontal: boolean };

export const dcColumns = 120;
export const dcRows = 80;

// Pixel sizes of the supplied art. Each piece is fitted inside its spreadsheet cells without stretching.
const artSizes: Record<string, [width: number, height: number]> = {
  CAP: [345, 224], WH: [289, 177], WM: [146, 234], LM: [281, 188], SM: [443, 180], LC: [324, 181], SC: [286, 172],
  CF: [232, 157], PR: [235, 158], DJ: [163, 130], VC: [369, 153],
  RH1: [151, 142], RH2: [142, 142], RH3: [149, 145], RH4: [137, 148], LR2: [154, 125], LR3: [160, 129], LR4: [188, 133],
  HR1: [189, 103], HR2: [193, 111], HTL: [115, 165], AN1: [180, 171], AN2: [155, 162],
  TR: [182, 108], HD: [208, 91], FL: [136, 80], BN: [118, 73], BR: [124, 62], HY: [66, 88], SL: [68, 127], TL: [80, 128], BuS: [151, 99]
};

function roomFor(rect: DcMapRect): DcMapRect {
  // The wide government building gets two more columns, which its lots have room for.
  if (rect.code === 'HR1') return { ...rect, col: rect.col === 26 || rect.col === 37 ? rect.col - 1 : rect.col, width: 8 };
  // A traffic light is taller than one tile.
  if (rect.code === 'TL') return { ...rect, row: rect.row - 1, height: 2 };
  return rect;
}

export function fitArt(source: DcMapRect): Box {
  const rect = roomFor(source);
  const art = artSizes[rect.code];
  if (!art) return { x: rect.col, y: rect.row, width: rect.width, height: rect.height };
  const scale = Math.min(rect.width / art[0], rect.height / art[1]);
  const width = art[0] * scale;
  const height = art[1] * scale;
  return { x: rect.col + (rect.width - width) / 2, y: rect.row + rect.height - height, width, height };
}

/** Whole tiles the art covers, ignoring slivers under a third of a tile. */
export function footprint(box: Box): Box {
  const x = Math.floor(box.x + 0.34);
  const y = Math.floor(box.y + 0.34);
  return { x, y, width: Math.ceil(box.x + box.width - 0.34) - x, height: Math.ceil(box.y + box.height - 0.34) - y };
}

const inBox = (box: Box, col: number, row: number) => col >= box.x && col < box.x + box.width && row >= box.y && row < box.y + box.height;

/** Steps between a tile and the nearest edge of a box; 0 when inside. */
export function distanceTo(box: Box, col: number, row: number) {
  return Math.max(box.x - col, col - (box.x + box.width - 1), box.y - row, row - (box.y + box.height - 1), 0);
}

// Every road is four tiles wide: parking, traffic, traffic, parking.
export const roads: Road[] = [
  { id: 'k', x: 0, y: 2, width: 120, height: 4, horizontal: true },
  { id: 'h', x: 0, y: 18, width: 120, height: 4, horizontal: true },
  { id: 'penn', x: 46, y: 32, width: 74, height: 4, horizontal: true },
  { id: 'ind', x: 0, y: 69, width: 120, height: 4, horizontal: true },
  { id: '23', x: 20, y: 0, width: 4, height: 22, horizontal: false },
  { id: '17', x: 34, y: 0, width: 4, height: 22, horizontal: false },
  { id: '15', x: 46, y: 0, width: 4, height: 36, horizontal: false },
  { id: '12', x: 64, y: 0, width: 4, height: 36, horizontal: false },
  { id: '7', x: 76, y: 0, width: 4, height: 80, horizontal: false },
  { id: '3', x: 90, y: 0, width: 4, height: 80, horizontal: false },
  { id: '1', x: 104, y: 0, width: 4, height: 80, horizontal: false }
];

export type Intersection = Box & { west: boolean; east: boolean; north: boolean; south: boolean };

// Each side is true when a road continues that way, so corners and T-junctions get a curb instead.
export const intersections: Intersection[] = roads.filter((road) => road.horizontal).flatMap((across) =>
  roads.filter((down) => !down.horizontal && down.x >= across.x && down.y + down.height > across.y).map((down) => ({
    x: down.x,
    y: across.y,
    width: 4,
    height: 4,
    west: across.x < down.x,
    east: across.x + across.width > down.x + 4,
    north: down.y < across.y,
    south: down.y + down.height > across.y + 4
  })));

export const crosswalks: Road[] = intersections.flatMap((box) => [
  ...(box.west ? [{ id: `${box.x}-${box.y}-w`, x: box.x - 1, y: box.y, width: 1, height: 4, horizontal: true }] : []),
  ...(box.east ? [{ id: `${box.x}-${box.y}-e`, x: box.x + 4, y: box.y, width: 1, height: 4, horizontal: true }] : []),
  ...(box.north ? [{ id: `${box.x}-${box.y}-n`, x: box.x, y: box.y - 1, width: 4, height: 1, horizontal: false }] : []),
  ...(box.south ? [{ id: `${box.x}-${box.y}-s`, x: box.x, y: box.y + 4, width: 4, height: 1, horizontal: false }] : [])
]);

/** The intersection plus its crosswalks: the area cars must not stop in. */
export function junctionAt(col: number, row: number) {
  return intersections.find((box) => inBox({ x: box.x - 1, y: box.y - 1, width: 6, height: 6 }, col, row)
    && roads.some((road) => inBox(road, col, row)));
}

const riverStart = Math.min(...dcRiverTiles.map(([col]) => col));
export const bridges = roads.filter((road) => road.horizontal).map((road) => ({ x: riverStart, y: road.y, width: dcColumns - riverStart, height: road.height }));

const parkingSpots: [number, number][] = [
  [8, 2], [15, 2], [28, 2], [42, 2], [56, 2], [71, 2], [84, 2], [98, 2], [9, 21], [27, 21], [41, 21], [55, 21], [72, 21], [85, 21], [99, 21],
  [54, 32], [71, 32], [84, 32], [97, 32], [24, 72], [33, 72], [62, 72], [70, 72], [98, 72], [76, 10], [76, 26], [76, 62], [107, 12], [107, 27], [107, 58]
];

// Parked cars face the way traffic runs on their side of the street.
export const parkedCars = parkingSpots.map(([col, row]) => {
  const road = roads.find((item) => inBox(item, col, row))!;
  const angle = road.horizontal ? (row === road.y ? 270 : 90) : (col === road.x ? 180 : 0);
  return { col, row, angle };
});

const riverTiles = new Set(dcRiverTiles.map(String));
const landmarkCodes = new Set(['CAP', 'WH', 'WM', 'RP', 'LM', 'SM', 'LC', 'SC', 'CF', 'PR', 'DJ', 'VC']);
const buildingCodes = new Set(['RH1', 'RH2', 'RH3', 'RH4', 'LR2', 'LR3', 'LR4', 'HR1', 'HR2', 'HTL', 'AN1', 'AN2']);
const place = (rect: DcMapRect) => {
  const art = fitArt(rect);
  return { code: rect.code, art, solid: footprint(art) };
};
export const landmarks = dcMapRects.filter((rect) => landmarkCodes.has(rect.code)).map(place);
export const buildings = dcMapRects.filter((rect) => buildingCodes.has(rect.code)).map(place);
export const cityProps = dcMapRects.filter((rect) => !landmarkCodes.has(rect.code) && !buildingCodes.has(rect.code) && artSizes[rect.code]).map(place);

export function isBlocked(col: number, row: number) {
  return riverTiles.has(`${col},${row}`) && !roads.some((road) => inBox(road, col, row))
    || [...landmarks, ...buildings].some((item) => inBox(item.solid, col, row))
    || parkedCars.some((car) => car.col === col && car.row === row);
}

/**
 * Moves each stop of a walking route to the nearest open ground, off roads, water, and buildings.
 * Pass the same `taken` list for people who can be talked to, so no two end up side by side.
 */
export function onFoot(route: [number, number][], taken: Tile[] = []): [number, number][] {
  const isOpen = (col: number, row: number) => col >= 2 && col < dcColumns - 2 && row >= 2 && row < dcRows - 2
    && !isBlocked(col, row)
    && !roads.some((road) => inBox(road, col, row))
    && !cityProps.some((prop) => inBox(prop.solid, col, row))
    && !taken.some((tile) => Math.max(Math.abs(tile.col - col), Math.abs(tile.row - row)) <= 1);
  const placed = route.map(([col, row]): [number, number] => {
    let best: [number, number] = [col, row];
    let bestDistance = Infinity;
    for (let x = col - 9; x <= col + 9; x += 1) {
      for (let y = row - 9; y <= row + 9; y += 1) {
        const distance = Math.hypot(x - col, y - row);
        if (distance < bestDistance && isOpen(x, y)) {
          best = [x, y];
          bestDistance = distance;
        }
      }
    }
    return best;
  });
  taken.push(...placed.map(([col, row]) => ({ col, row })));
  return placed;
}
