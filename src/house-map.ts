// The House map's single source of truth. Walls, floors, and collision all come from here,
// so the art and the walkable area cannot drift apart.
//
// Every number is a 48px tile on the 192 x 40 grid in house-tile-map.xlsx, using that sheet's
// own headers: column headers run 0-191 (sheet column B is 0) and row labels run 0-39 (sheet
// row 2 is 0). The first wall cell, E2, is therefore column 3, row 0, not column 0.
export const houseTileSize = 48;

export type HouseFloor = { id: string; column: number; row: number; columns: number; rows: number };

export const houseFloors: HouseFloor[] = [
  { id: 'chamber', column: 40, row: 3, columns: 111, rows: 25 },
  { id: 'gallery', column: 41, row: 4, columns: 109, rows: 3 },
  { id: 'west-caucus', column: 4, row: 5, columns: 19, rows: 10 },
  { id: 'east-caucus', column: 167, row: 5, columns: 20, rows: 10 },
  { id: 'west-cloak', column: 27, row: 5, columns: 9, rows: 23 },
  { id: 'east-cloak', column: 154, row: 5, columns: 9, rows: 23 },
  { id: 'west-upper-door', column: 23, row: 10, columns: 17, rows: 2 },
  { id: 'west-lower-door', column: 36, row: 20, columns: 4, rows: 2 },
  { id: 'east-upper-door', column: 151, row: 10, columns: 16, rows: 2 },
  { id: 'east-lower-door', column: 151, row: 20, columns: 3, rows: 2 },
  { id: 'connector', column: 90, row: 28, columns: 11, rows: 5 },
  { id: 'committee', column: 71, row: 33, columns: 50, rows: 3 },
  { id: 'hall-entrance', column: 94, row: 36, columns: 4, rows: 1 },
  { id: 'hall', column: 11, row: 37, columns: 170, rows: 2 },
  { id: 'dc-exit', column: 95, row: 39, columns: 2, rows: 1 }
];

// The Speaker's rostrum: solid, centered on the chamber, against its north wall.
export const houseRostrum: HouseFloor = { id: 'rostrum', column: 84, row: 3, columns: 23, rows: 7 };

// Wall runs: [row, first column, last column].
export const houseWallRuns: [row: number, start: number, end: number][] = [
  [0, 3, 191],
  [1, 3, 191],
  [2, 3, 191],
  [3, 3, 39], [3, 151, 191],
  [4, 3, 39], [4, 151, 191],
  [5, 3, 3], [5, 23, 26], [5, 36, 39], [5, 151, 153], [5, 163, 166], [5, 187, 191],
  [6, 3, 3], [6, 23, 26], [6, 36, 39], [6, 151, 153], [6, 163, 166], [6, 187, 191],
  [7, 3, 3], [7, 23, 26], [7, 36, 39], [7, 151, 153], [7, 163, 166], [7, 187, 191],
  [8, 3, 3], [8, 23, 26], [8, 36, 39], [8, 151, 153], [8, 163, 166], [8, 187, 191],
  [9, 3, 3], [9, 23, 26], [9, 36, 39], [9, 151, 153], [9, 163, 166], [9, 187, 191],
  [10, 3, 3], [10, 187, 191],
  [11, 3, 3], [11, 187, 191],
  [12, 3, 3], [12, 23, 26], [12, 36, 39], [12, 151, 153], [12, 163, 166], [12, 187, 191],
  [13, 3, 3], [13, 23, 26], [13, 36, 39], [13, 151, 153], [13, 163, 166], [13, 187, 191],
  [14, 3, 3], [14, 23, 26], [14, 36, 39], [14, 151, 153], [14, 163, 166], [14, 187, 191],
  [15, 3, 26], [15, 36, 39], [15, 151, 153], [15, 163, 191],
  [16, 3, 26], [16, 36, 39], [16, 151, 153], [16, 163, 191],
  [17, 3, 26], [17, 36, 39], [17, 151, 153], [17, 163, 191],
  [18, 3, 26], [18, 36, 39], [18, 151, 153], [18, 163, 191],
  [19, 3, 26], [19, 36, 39], [19, 151, 153], [19, 163, 191],
  [20, 3, 26], [20, 163, 191],
  [21, 3, 26], [21, 163, 191],
  [22, 3, 26], [22, 36, 39], [22, 151, 153], [22, 163, 191],
  [23, 3, 26], [23, 36, 39], [23, 151, 153], [23, 163, 191],
  [24, 3, 26], [24, 36, 39], [24, 151, 153], [24, 163, 191],
  [25, 3, 26], [25, 36, 39], [25, 151, 153], [25, 163, 191],
  [26, 3, 26], [26, 36, 39], [26, 151, 153], [26, 163, 191],
  [27, 3, 26], [27, 36, 39], [27, 151, 153], [27, 163, 191],
  [28, 3, 89], [28, 101, 191],
  [29, 3, 89], [29, 101, 191],
  [30, 3, 89], [30, 101, 191],
  [31, 3, 89], [31, 101, 191],
  [32, 3, 89], [32, 101, 191],
  [33, 3, 70], [33, 121, 191],
  [34, 3, 70], [34, 121, 191],
  [35, 3, 70], [35, 121, 191],
  [36, 3, 93], [36, 98, 191],
  [37, 3, 10], [37, 181, 191],
  [38, 3, 10], [38, 181, 191],
  [39, 3, 94], [39, 97, 191]
];

function isInside(area: HouseFloor, column: number, row: number) {
  return column >= area.column && column < area.column + area.columns && row >= area.row && row < area.row + area.rows;
}

export function isHouseTileWalkable(column: number, row: number) {
  return houseFloors.some((floor) => isInside(floor, column, row))
    && !isInside(houseRostrum, column, row)
    && !houseWallRuns.some(([wallRow, start, end]) => wallRow === row && column >= start && column <= end);
}
