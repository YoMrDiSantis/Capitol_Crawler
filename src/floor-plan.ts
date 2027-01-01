// Shared by every walkable building map. A plan lists rooms and furniture in tiles. Walls, floors,
// furniture, and walking all come from it, so the picture and the places a player can stand always
// match. One tile is 50 px, and tile (col, row) is centered on (col * 50, row * 50).
export const tile = 50;

export type Cell = { col: number; row: number };
export type Room = {
  id: string;
  floor: 'marble' | 'wood' | 'carpet' | 'stone' | 'terrazzo';
  /** Height in px of the wall standing behind the room. */
  wall: number;
  // First and last tiles.
  left: number; top: number; right: number; bottom: number;
  /** Cuts this many tiles off each corner. */
  corner?: number;
};
export type Prop = {
  id: string; art: string; x: number; width: number; height: number;
  /** Where the front edge meets the floor, in px. People below this line stand in front. */
  base: number;
  mirrored?: boolean;
  solid?: { left: number; top: number; right: number; bottom: number };
};
export type Walker = { sprite: string; route: Cell[] };
export type Plan = {
  width: number; height: number; walls: 'cream' | 'brick' | 'tile'; rooms: Room[]; props: Prop[];
  isOpen: (col: number, row: number) => boolean;
  path: (from: Cell, to: Cell) => Cell[];
  strolls: (list: { sprite: string; stops: [number, number][] }[]) => Walker[];
};
/** Something a player can use from any touching tile. */
export type Point = { id: string; label: string; target: Cell | Prop; run: () => void; sign?: { x: number; y: number }; locked?: boolean; lockedNote?: string; lockedPrompt?: string };
/** A named person who takes up one tile. With a `route` they wander it, and stop to face a player who comes close. */
export type Person = { id: string; name: string; cell: Cell; sprite: string; run: () => void; prompt?: string; mark?: string; facing?: number; walking?: boolean; disabled?: boolean; route?: Cell[] };

/** The room outline in px. With `rise`, the outline also covers the wall standing behind the room. */
export function roomOutline(room: Room, rise = 0): string {
  const half = tile / 2;
  const left = room.left * tile - half;
  const right = room.right * tile + half;
  const top = room.top * tile - half;
  const bottom = room.bottom * tile + half;
  const cut = room.corner ? (room.corner + 1) * tile - 15 : 0;
  const points = cut
    ? [[left + cut, top - rise], [right - cut, top - rise], [right, top + cut - rise], [right, bottom - cut], [right - cut, bottom], [left + cut, bottom], [left, bottom - cut], [left, top + cut - rise]]
    : [[left, top - rise], [right, top - rise], [right, bottom], [left, bottom]];
  return points.map((point) => point.join(',')).join(' ');
}

function inRoom(room: Room, col: number, row: number) {
  if (col < room.left || col > room.right || row < room.top || row > room.bottom) return false;
  if (!room.corner) return true;
  const fromSide = Math.min(col - room.left, room.right - col);
  const fromEnd = Math.min(row - room.top, room.bottom - row);
  return fromSide + fromEnd >= room.corner;
}

/** Furniture on tiles `left` to `right`, with its front edge at the bottom of `row`. */
export function stand(id: string, art: string, left: number, right: number, row: number, width: number, height: number, extra: { deep?: number; mirrored?: boolean } = {}): Prop {
  return { id, art, x: (left + right) / 2 * tile, width, height, mirrored: extra.mirrored, base: row * tile + 23, solid: { left, right, bottom: row, top: row - (extra.deep ?? 1) + 1 } };
}
/** Art hung on the wall behind `row`, such as a door or painting. It blocks nothing. `up` raises it off the floor. */
export function hang(id: string, art: string, col: number, row: number, width: number, height: number, up = 0): Prop {
  return { id, art, x: col * tile, width, height, base: row * tile - tile / 2 - up };
}
export const plant = (id: string, col: number, row: number) => stand(id, '/assets/house/house-plant.svg', col, col, row, 44, 88);

/** Tiles between a spot and the nearest edge of a prop or door. 0 is the same tile and 1 is touching. */
export function tilesFrom(target: Cell | Prop, col: number, row: number) {
  const box = 'col' in target ? { left: target.col, right: target.col, top: target.row, bottom: target.row } : target.solid!;
  return Math.max(box.left - col, col - box.right, box.top - row, row - box.bottom, 0);
}

// Sprite sheet rows: 0 toward the viewer, 1 left, 2 right, 3 away.
export const facingFor = (from: Cell, to: Cell) => to.col < from.col ? 1 : to.col > from.col ? 2 : to.row < from.row ? 3 : 0;
export const facingSteps = [{ col: 0, row: 1 }, { col: -1, row: 0 }, { col: 1, row: 0 }, { col: 0, row: -1 }];

export function createPlan(plan: Pick<Plan, 'width' | 'height' | 'walls' | 'rooms' | 'props'>): Plan {
  const key = (col: number, row: number) => `${col},${row}`;
  const solid = new Set<string>();
  for (const prop of plan.props) {
    if (!prop.solid) continue;
    for (let row = prop.solid.top; row <= prop.solid.bottom; row += 1) for (let col = prop.solid.left; col <= prop.solid.right; col += 1) solid.add(key(col, row));
  }
  const isOpen = (col: number, row: number) => plan.rooms.some((room) => inRoom(room, col, row)) && !solid.has(key(col, row));
  // Shortest walk between two open tiles, not counting the first.
  function path(from: Cell, to: Cell): Cell[] {
    const cameFrom = new Map<string, Cell | null>([[key(from.col, from.row), null]]);
    const queue = [from];
    for (const cell of queue) {
      if (cell.col === to.col && cell.row === to.row) {
        const steps: Cell[] = [];
        for (let step: Cell | null = cell; step && step !== from; step = cameFrom.get(key(step.col, step.row)) ?? null) steps.unshift(step);
        return steps;
      }
      for (const side of facingSteps) {
        const next = { col: cell.col + side.col, row: cell.row + side.row };
        if (cameFrom.has(key(next.col, next.row)) || !isOpen(next.col, next.row)) continue;
        cameFrom.set(key(next.col, next.row), cell);
        queue.push(next);
      }
    }
    return [];
  }
  // People who stroll between these stops, resting at each one. They have nothing to say.
  const strolls: Plan['strolls'] = (list) => list.map(({ sprite, stops }) => {
    const cells = stops.map(([col, row]) => ({ col, row }));
    return { sprite, route: cells.flatMap((cell, index) => {
      const walk = path(cell, cells[(index + 1) % cells.length]);
      return walk.length ? [...walk, walk[walk.length - 1], walk[walk.length - 1]] : [cell];
    }) };
  });
  return { ...plan, isOpen, path, strolls };
}
