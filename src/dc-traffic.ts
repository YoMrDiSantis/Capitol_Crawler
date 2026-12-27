import { junctionAt, type Tile } from './dc-map';

// Cars drive on the right, one tile per tick, stop for red lights, for the car ahead, and for the player.
export const trafficTick = 260;

export type Car = { id: number; art: string; col: number; row: number; angle: number; lap: number };
type Driver = Car & { path: Tile[]; index: number };

const eastbound = (y: number): [number, number][] => [[0, y + 2], [119, y + 2]];
const westbound = (y: number): [number, number][] => [[119, y + 1], [0, y + 1]];
const southbound = (x: number): [number, number][] => [[x + 1, 0], [x + 1, 79]];
const northbound = (x: number): [number, number][] => [[x + 2, 79], [x + 2, 0]];

const routes: { points: [number, number][]; cars: number }[] = [
  ...[2, 18, 69].flatMap((y) => [{ points: eastbound(y), cars: 2 }, { points: westbound(y), cars: 2 }]),
  ...[76, 90, 104].flatMap((x) => [{ points: southbound(x), cars: 1 }, { points: northbound(x), cars: 1 }]),
  // 23rd and 17th end at H Street; 15th and 12th end at Pennsylvania Avenue.
  { points: [[21, 0], [21, 19], [0, 19]], cars: 1 },
  { points: [[119, 19], [22, 19], [22, 0]], cars: 1 },
  { points: [[35, 0], [35, 19], [0, 19]], cars: 1 },
  { points: [[119, 19], [36, 19], [36, 0]], cars: 1 },
  { points: [[47, 0], [47, 34], [119, 34]], cars: 2 },
  { points: [[119, 33], [48, 33], [48, 0]], cars: 1 },
  { points: [[119, 33], [66, 33], [66, 0]], cars: 1 },
  { points: [[65, 0], [65, 33], [48, 33], [48, 0]], cars: 1 }
];
const art = ['sedan-silver', 'taxi', 'sedan-blue', 'van', 'sedan-red'];

function tilesAlong(points: [number, number][]) {
  const tiles: Tile[] = [{ col: points[0][0], row: points[0][1] }];
  for (const [col, row] of points.slice(1)) {
    let last = tiles[tiles.length - 1];
    while (last.col !== col || last.row !== row) {
      last = { col: last.col + Math.sign(col - last.col), row: last.row + Math.sign(row - last.row) };
      tiles.push(last);
    }
  }
  return tiles;
}

function heading(from: Tile, to: Tile) {
  if (to.col > from.col) return 90;
  if (to.col < from.col) return 270;
  return to.row > from.row ? 180 : 0;
}

export function createTraffic() {
  const drivers: Driver[] = [];
  const isClear = (tile: Tile | undefined, self?: Driver) =>
    !tile || !drivers.some((other) => other !== self && other.col === tile.col && other.row === tile.row);
  const hasRoom = (path: Tile[], index: number, self?: Driver) =>
    [-2, -1, 0, 1, 2].every((offset) => isClear(path[index + offset], self));

  routes.forEach((route, routeIndex) => {
    const path = tilesAlong(route.points);
    for (let count = 0; count < route.cars; count += 1) {
      let index = Math.floor(((count + ((routeIndex * 0.37) % 1)) / route.cars) * (path.length - 4)) % (path.length - 4);
      while (junctionAt(path[index].col, path[index].row) || !hasRoom(path, index)) index = (index + 1) % (path.length - 4);
      const id = drivers.length;
      drivers.push({ id, art: art[id % art.length], ...path[index], angle: heading(path[index], path[index + 1]), lap: 0, path, index });
    }
  });

  let tick = 0;
  return {
    cars: () => drivers.map(({ id, art, col, row, angle, lap }): Car => ({ id, art, col, row, angle, lap })),
    step(player: Tile) {
      tick = (tick + 1) % 56;
      const green = tick < 18 ? 'across' : tick >= 28 && tick < 46 ? 'down' : null;
      for (const driver of drivers) {
        const { path, index } = driver;
        const next = path[index + 1];
        if (!next) {
          // Off the edge of the map: come back in at the start once there is space.
          if (hasRoom(path, 0, driver)) Object.assign(driver, { ...path[0], index: 0, lap: driver.lap + 1, angle: heading(path[0], path[1]) });
          continue;
        }
        const ahead = [next, path[index + 2]];
        if (ahead.some((tile) => !isClear(tile, driver) || (tile && tile.col === player.col && tile.row === player.row))) continue;
        const direction = heading(path[index], next);
        if (junctionAt(next.col, next.row) && !junctionAt(driver.col, driver.row)) {
          if (green !== (direction % 180 ? 'across' : 'down')) continue;
          let exit = index + 1;
          while (path[exit] && junctionAt(path[exit].col, path[exit].row)) exit += 1;
          if (![0, 1, 2].every((offset) => isClear(path[exit + offset], driver))) continue;
        }
        // Turn the short way round so a car never spins.
        const turn = ((direction - driver.angle) % 360 + 540) % 360 - 180;
        Object.assign(driver, { ...next, index: index + 1, angle: driver.angle + turn });
      }
    }
  };
}
