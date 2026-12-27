import shippedLayout from './house-default-layout.json';

export type HousePropType =
  | 'desk'
  | 'chair'
  | 'table'
  | 'lectern'
  | 'bookshelf'
  | 'bench'
  | 'statue'
  | 'display-case'
  | 'message-board'
  | 'paper-table'
  | 'carpet'
  | 'column'
  | 'statue-standing'
  | 'statue-seated'
  | 'statue-orator'
  | 'exhibit-case'
  | 'pedestal'
  | 'flag'
  | 'plant'
  | 'railing'
  | 'sofa'
  | 'conference-table'
  | 'lockers'
  | 'coat-rack'
  | 'water-cooler'
  | 'window'
  | 'painting-portrait'
  | 'painting-capitol'
  | 'rug'
  | 'medallion';

export type HouseProp = {
  id: string;
  type: HousePropType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  mirrored?: boolean;
};

export type HouseLayout = {
  version: 1;
  /** Unused since the desks became ordinary props; kept so older exported layouts still load. */
  hideBuiltInDesks: boolean;
  props: HouseProp[];
};

export const HOUSE_LAYOUT_KEY = 'capitol-hill-crawler-house-layout-v2';
const OLD_HOUSE_LAYOUT_KEY = 'capitol-hill-crawler-house-layout-v1';
export const housePropLabels: Record<HousePropType, string> = {
  desk: 'House desk',
  chair: 'Chair',
  table: 'Committee table',
  lectern: 'Lectern',
  bookshelf: 'Bookshelf',
  bench: 'Bench',
  statue: 'Statue',
  'display-case': 'Display case',
  'message-board': 'Message board',
  'paper-table': 'Paper table',
  carpet: 'Carpet section',
  column: 'Column',
  'statue-standing': 'Standing statue',
  'statue-seated': 'Seated statue',
  'statue-orator': 'Speaking statue',
  'exhibit-case': 'Glass exhibit case',
  pedestal: 'Open book stand',
  flag: 'Flag',
  plant: 'Potted plant',
  railing: 'Gallery railing',
  sofa: 'Sofa',
  'conference-table': 'Conference table with chairs',
  lockers: 'Lockers',
  'coat-rack': 'Coat rack',
  'water-cooler': 'Water cooler',
  window: 'Window',
  'painting-portrait': 'Portrait painting',
  'painting-capitol': 'Capitol painting',
  rug: 'Star rug',
  medallion: 'Floor medallion'
};

export const housePropTypes = Object.keys(housePropLabels) as HousePropType[];

// The furniture every player sees. To change it, export from Map Builder and replace the JSON file.
export const defaultHouseLayout = shippedLayout as HouseLayout;

// Things people walk over (or that hang on a wall) instead of around.
const floorProps: HousePropType[] = ['carpet', 'rug', 'medallion'];
const wallProps: HousePropType[] = ['window', 'painting-portrait', 'painting-capitol'];

export function housePropLayer(type: HousePropType) {
  return floorProps.includes(type) ? 'floor' : wallProps.includes(type) ? 'wall' : 'solid';
}

/** Every "column,row" tile that furniture stands on. */
export function solidPropTiles(layout: HouseLayout, tileSize: number) {
  const tiles = new Set<string>();
  for (const prop of layout.props) {
    if (housePropLayer(prop.type) !== 'solid') continue;
    // A quarter turn swaps the footprint around the prop's center.
    const turned = prop.rotation % 180 !== 0;
    const width = turned ? prop.height : prop.width;
    const height = turned ? prop.width : prop.height;
    const left = prop.x / tileSize + (prop.width - width) / 2;
    const top = prop.y / tileSize + (prop.height - height) / 2;
    for (let column = Math.floor(left); column < Math.ceil(left + width); column += 1) {
      for (let row = Math.floor(top); row < Math.ceil(top + height); row += 1) tiles.add(`${column},${row}`);
    }
  }
  return tiles;
}

export function loadHouseLayout(storage: Storage): HouseLayout {
  const read = (key: string) => {
    const layout: unknown = JSON.parse(storage.getItem(key) ?? 'null');
    return isHouseLayout(layout) && layout.props.length ? layout : null;
  };
  const saved = read(HOUSE_LAYOUT_KEY);
  if (saved) return saved;
  const old = read(OLD_HOUSE_LAYOUT_KEY);
  if (!old) return defaultHouseLayout;
  // Layouts saved before the House was decorated keep their own pieces and gain the new ones.
  const added = defaultHouseLayout.props.filter((prop) => prop.id.startsWith('decor-'));
  const isFloor = (prop: HouseProp) => housePropLayer(prop.type) === 'floor';
  return { ...old, props: [...added.filter(isFloor), ...old.props, ...added.filter((prop) => !isFloor(prop))] };
}

export function isHouseLayout(value: unknown): value is HouseLayout {
  if (!value || typeof value !== 'object') return false;
  const layout = value as Partial<HouseLayout>;
  return layout.version === 1
    && typeof layout.hideBuiltInDesks === 'boolean'
    && Array.isArray(layout.props)
    && layout.props.every((prop) => prop
      && typeof prop.id === 'string'
      && housePropTypes.includes(prop.type as HousePropType)
      && [prop.x, prop.y, prop.width, prop.height, prop.rotation].every((number) => typeof number === 'number' && Number.isFinite(number)));
}
