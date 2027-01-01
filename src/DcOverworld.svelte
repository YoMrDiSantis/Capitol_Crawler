<script lang="ts">
  import { onMount } from 'svelte';
  import Player from './Player.svelte';
  import { bridges, buildings, cityProps, crosswalks, dcColumns, dcRows, distanceTo, intersections, isBlocked, landmarks, onFoot, parkedCars, roads, type Box, type Tile } from './dc-map';
  import { createTraffic, trafficTick, type Car } from './dc-traffic';

  const tileSize = 48;
  type Spot = { id: string; label: string; district: string };
  type Tourist = { name: string; sprite: string; route: [number, number][] };

  function displayName(name: string) {
    return name.split(',')[0];
  }

  import { touristInteractionId } from './story-dialogue';
  let { paused = false, oncar, minutes, whiteHouseOpen, notebookEntries = 0, touristClaims = [], washingtonGhostComplete, lincolnGhostComplete, playerSkinTone, playerPresentation, playerParty, onrotunda, onspot, ontourist, onwashington, onlincoln, onwait }: {
    paused?: boolean; oncar: () => void; minutes: number; whiteHouseOpen: boolean; notebookEntries?: number; touristClaims?: string[]; washingtonGhostComplete: boolean; lincolnGhostComplete: boolean; playerSkinTone: string; playerPresentation: 'female' | 'male'; playerParty: 'D' | 'R'; onrotunda: () => void; onspot: (id: string) => void; ontourist: (name: string) => void; onwashington: () => void; onlincoln: () => void; onwait: () => void;
  } = $props();

  const isNear = (tile: Tile) => Math.max(Math.abs(tile.col - col), Math.abs(tile.row - row)) <= 1;
   let col = $state(99); let row = $state(58); let walkerStep = $state(0); let viewWidth = $state(1300); let viewHeight = $state(900);
  let hour = $derived(Math.floor(minutes / 60) % 24); let night = $derived(hour >= 20 || hour < 6);
  let timeLabel = $derived(`${hour === 0 ? 12 : hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`);
   const landmarkDetails: Record<string, Spot> = {
     CAP: { id: 'capitol', label: 'U.S. CAPITOL / ROTUNDA', district: 'CAPITOL HILL' }, WH: { id: 'white-house', label: 'WHITE HOUSE', district: 'PRESIDENTIAL DISTRICT' }, WM: { id: 'monument', label: 'WASHINGTON MONUMENT', district: 'NATIONAL MALL' }, RP: { id: 'reflecting', label: 'REFLECTING POOL', district: 'WEST MALL' }, LM: { id: 'lincoln', label: 'LINCOLN MEMORIAL', district: 'WEST MALL' }, SM: { id: 'smithsonian', label: 'SMITHSONIAN MUSEUMS', district: 'MUSEUM ROW' }, LC: { id: 'library', label: 'LIBRARY OF CONGRESS', district: 'CAPITOL HILL' }, SC: { id: 'court', label: 'SUPREME COURT', district: 'CAPITOL HILL' }, CF: { id: 'cafe', label: 'MALL CAFE & DINER', district: 'MUSEUM ROW' }, PR: { id: 'press', label: 'PRESS ROW', district: 'PENN QUARTER' }, DJ: { id: 'duncan', label: 'DUNCAN JOHNSON', district: 'WEST MALL' }, VC: { id: 'tourists', label: 'TOURISTS & LOCALS', district: 'CAPITOL HILL' }
   };
   const buildingCodes: Record<string, string> = { RH1: 'rowhouse1', RH2: 'rowhouse2', RH3: 'rowhouse3', RH4: 'rowhouse4', LR2: 'lowrise2', LR3: 'lowrise3', LR4: 'lowrise4', HR1: 'highrise1', HR2: 'highrise2', HTL: 'hotel', AN1: 'annex1', AN2: 'annex2' };
   const propCodes: Record<string, string> = { TR: 'tree-group', HD: 'hedge-row', FL: 'flower-bed', BN: 'park-bench', BR: 'bike-rack', HY: 'fire-hydrant', SL: 'streetlamp', TL: 'traffic-light', BuS: 'bus-stop' };
   const spots = landmarks.map((landmark) => ({ ...landmark, ...landmarkDetails[landmark.code] }));
   const place = (box: Box) => `left:${box.x * tileSize}px;top:${box.y * tileSize}px;width:${box.width * tileSize}px;height:${box.height * tileSize}px`;
   const vehicleArt = ['sedan-red', 'van', 'sedan-silver', 'taxi', 'sedan-blue'];
  const strollRoutes: [number, number][][] = [
    [[14,44],[15,44],[16,44],[17,44],[18,44],[19,44]],[[22,45],[23,45],[24,45],[25,45],[26,45],[27,45],[28,45]],[[35,44],[36,44],[37,44],[38,44],[39,44],[40,44]],[[52,43],[53,43],[54,43],[55,43],[56,43],[57,43],[58,43]],[[62,45],[63,45],[64,45],[65,45],[66,45],[67,45]],[[82,44],[83,44],[84,44],[85,44],[86,44],[87,44]],[[33,52],[33,53],[33,54],[33,55],[33,56],[33,57]],[[47,48],[47,49],[47,50],[47,51],[47,52],[47,53]],[[55,50],[55,51],[55,52],[55,53],[55,54],[55,55]],[[62,60],[63,60],[64,60],[65,60],[66,60],[67,60]],[[78,61],[79,61],[80,61],[81,61],[82,61]],[[95,60],[96,60],[97,60],[98,60],[99,60]],[[99,59],[99,60],[99,61]],[[108,52],[109,52],[110,52],[111,53],[112,53],[113,53]],[[108,43],[109,43],[110,43],[111,43],[112,43]],[[24,10],[24,11],[24,12],[24,13],[24,14],[24,15]],[[32,24],[32,25],[32,26],[32,27],[32,28],[32,29]],[[44,9],[45,9],[46,9],[47,9],[48,9],[49,9]],[[50,14],[51,14],[52,14],[53,14]],[[62,26],[62,27],[62,28],[62,29],[62,30]],[[68,16],[69,16],[70,16],[71,16],[72,16],[73,16]],[[74,24],[74,25],[74,26],[74,27],[74,28]],[[81,10],[81,11],[81,12],[81,13],[81,14],[81,15]],[[88,26],[88,27],[88,28],[88,29],[88,30]],[[94,22],[95,22],[96,22],[97,22],[98,22]],[[102,10],[102,11],[102,12],[102,13],[102,14]],[[108,24],[109,24],[110,24],[111,24],[112,24]],[[18,26],[19,26],[19,27],[19,28],[18,28]],[[39,38],[39,39],[39,40],[39,41],[39,42]],[[74,63],[75,63],[75,64],[75,65],[74,65]]
  ];
  const walkerRoutes = strollRoutes.map((route) => onFoot(route));
  const patrol = (points: [number, number][]) => [...points, ...points.slice(1, -1).reverse()];
  const talkingSpots: Tile[] = [];
  const visit = (points: [number, number][]) => patrol(onFoot(points, talkingSpots));
  const stroll = (points: [number, number][]) => patrol(onFoot(points));
  const tourists: Tourist[] = [
    { name: 'Alex, K Street visitor', sprite: 'tourist-female', route: visit([[4,6],[7,6],[12,6],[16,6]]) },
    { name: 'Renee, Foggy Bottom visitor', sprite: 'tourist-male', route: visit([[20,8],[20,12],[20,16]]) },
    { name: 'Malik, 17th Street visitor', sprite: 'tourist-male', route: visit([[34,7],[34,11],[34,15]]) },
    { name: 'Dana, Downtown visitor', sprite: 'tourist-female', route: visit([[39,17],[43,17],[47,17]]) },
    { name: 'Adam Gruff', sprite: 'tourist-male', route: visit([[50,14],[51,14],[52,14],[53,14]]) },
    { name: 'Priya, White House visitor', sprite: 'tourist-female', route: visit([[58,17],[62,17],[66,17]]) },
    { name: 'Patrick Bryan', sprite: 'tourist-male', route: visit([[68,16],[69,16],[70,16],[71,16]]) },
    { name: 'Jordan, Embassy Row visitor', sprite: 'tourist-female', route: visit([[76,8],[76,12],[76,16]]) },
    { name: 'Tessa, Upper Downtown visitor', sprite: 'tourist-female', route: visit([[82,17],[86,17],[90,17]]) },
    { name: 'Wes, North Capitol visitor', sprite: 'tourist-male', route: visit([[92,8],[92,12],[92,16]]) },
    { name: 'Morgan, NoMa visitor', sprite: 'tourist-female', route: visit([[104,7],[108,7],[112,7]]) },
    { name: 'Seth, Union Station visitor', sprite: 'tourist-male', route: visit([[106,18],[110,18],[114,18]]) },
    { name: 'Ari, 15th Street visitor', sprite: 'tourist-female', route: visit([[46,23],[46,27],[46,31]]) },
    { name: 'Benjamin Swifeali', sprite: 'tourist-male', route: visit([[62,26],[62,27],[62,28],[62,29]]) },
    { name: 'Carmen, Penn Quarter visitor', sprite: 'tourist-female', route: visit([[70,31],[74,31],[78,31]]) },
    { name: 'Mason, Judiciary Square visitor', sprite: 'tourist-male', route: visit([[84,31],[88,31],[92,31]]) },
    { name: 'Nia, East Capitol visitor', sprite: 'tourist-female', route: visit([[100,34],[104,34],[108,34]]) },
    { name: 'Yuki Tanaka', sprite: 'tourist-female', route: visit([[39,42],[39,41],[39,40],[39,39]]) },
    { name: 'Cadet Owusu', sprite: 'tourist-male', route: visit([[47,43],[47,44],[47,45],[47,46]]) },
    { name: 'Big Country Merck', sprite: 'tourist-male', route: visit([[62,45],[63,45],[64,45],[65,45]]) },
    { name: 'Deshawn Ottley', sprite: 'tourist-male', route: visit([[68,41],[69,41],[70,41],[71,41]]) },
    { name: 'Roadmap Higgins', sprite: 'tourist-male', route: visit([[74,42],[74,43],[74,44],[74,45]]) },
    { name: 'The Kowalski Twins', sprite: 'tourist-female', route: visit([[78,44],[79,44],[80,44],[81,44]]) },
    { name: 'Sister Agnes Boyle', sprite: 'tourist-female', route: visit([[108,43],[109,43],[110,43],[111,43]]) },
    { name: 'Jenna Browner', sprite: 'tourist-female', route: visit([[112,44],[113,44],[114,44],[115,44]]) },
    { name: 'Ranger Ruth Ibarra', sprite: 'tourist-female', route: visit([[12,53],[13,53],[14,53],[15,53]]) },
    { name: 'Frog Seibert', sprite: 'tourist-male', route: visit([[20,54],[20,57],[20,60],[20,63]]) },
    { name: 'Ilse Draeger', sprite: 'tourist-female', route: visit([[24,45],[25,45],[26,45],[27,45]]) },
    { name: 'The Brennan Family', sprite: 'tourist-male', route: visit([[32,45],[33,45],[34,45],[35,45]]) },
    { name: 'Mr. Pete Hollinger', sprite: 'tourist-male', route: visit([[48,61],[49,61],[50,61],[51,61]]) },
    { name: 'Benno the Vendor', sprite: 'tourist-male', route: visit([[54,62],[55,62],[56,62],[57,62]]) },
    { name: 'Mina, Museum Row visitor', sprite: 'tourist-female', route: visit([[60,60],[64,60],[68,60],[72,60]]) },
    { name: 'Adam Doorbell', sprite: 'tourist-male', route: visit([[84,65],[85,65],[86,65],[87,65]]) },
    { name: 'James E Tollbooth', sprite: 'tourist-male', route: visit([[91,66],[92,66],[93,66],[94,66]]) },
    { name: 'Pat Keller', sprite: 'tourist-female', route: visit([[100,66],[100,67],[100,68],[100,69]]) },
    { name: 'Dolores Vance', sprite: 'tourist-female', route: visit([[108,52],[109,52],[110,52],[111,53]]) },
    { name: 'Marguerite Ffolliott', sprite: 'tourist-female', route: visit([[112,54],[113,54],[114,54],[115,54]]) },
    { name: 'Leo, Southwest visitor', sprite: 'tourist-male', route: visit([[8,68],[12,68],[16,68]]) },
    { name: 'Amina, Wharf visitor', sprite: 'tourist-female', route: visit([[24,68],[28,68],[32,68]]) },
    { name: 'Cory, L Enfant visitor', sprite: 'tourist-male', route: visit([[40,68],[44,68],[48,68]]) },
    { name: 'Simone, Federal Center visitor', sprite: 'tourist-female', route: visit([[58,68],[62,68],[66,68]]) },
    { name: 'Victor, Southeast visitor', sprite: 'tourist-male', route: visit([[76,68],[80,68],[84,68]]) },
    { name: 'Paige, Capitol Riverfront visitor', sprite: 'tourist-female', route: visit([[96,68],[100,68],[104,68]]) },
    { name: 'Derek, East Side visitor', sprite: 'tourist-male', route: visit([[108,68],[112,68],[116,68]]) },
    // An educational administrator rooting for the bill. She walks past the Capitol, where every
    // player first steps into the city.
    { name: 'Dr. Maitland', sprite: 'crowd/female-congresswoman-2-medium', route: visit([[94,60],[95,60],[96,60],[97,60],[98,60],[99,60],[100,60],[101,60]]) }
  ];
  const cityWalkers: Tourist[] = [
    { name: 'K Street pedestrian', sprite: 'tourist-male', route: stroll([[22,7],[26,7],[30,7]]) },
    { name: 'Downtown pedestrian', sprite: 'tourist-female', route: stroll([[46,17],[50,17],[54,17]]) },
    { name: 'White House pedestrian', sprite: 'tourist-male', route: stroll([[64,22],[64,25],[64,28]]) },
    { name: 'Penn Quarter pedestrian', sprite: 'tourist-female', route: stroll([[76,31],[80,31],[84,31]]) },
    { name: 'Monument pedestrian', sprite: 'tourist-male', route: stroll([[43,41],[43,42],[43,43]]) },
    { name: 'Mall pedestrian', sprite: 'tourist-female', route: stroll([[58,45],[62,45],[66,45]]) },
    { name: 'Capitol pedestrian', sprite: 'tourist-male', route: stroll([[94,67],[98,67],[102,67]]) },
    { name: 'Library pedestrian', sprite: 'tourist-female', route: stroll([[108,55],[112,55],[116,55]]) },
    { name: 'Southwest pedestrian', sprite: 'tourist-male', route: stroll([[32,68],[36,68],[40,68]]) },
    { name: 'Riverfront pedestrian', sprite: 'tourist-female', route: stroll([[88,68],[92,68],[96,68]]) }
  ];
  const traffic = createTraffic();
  let cars = $state.raw<Car[]>(traffic.cars());
  // The blue car parked beside the Capitol, and its owner on the sidewalk.
  const ownedCar: Tile = { col: 107, row: 58 };
  const carOwner: Tile = { col: 108, row: 59 };
  let nearCar = $derived([ownedCar, carOwner].some(isNear));
   let nearbyTourist = $derived(tourists.find((tourist, index) => {
     const position = tourist.route[(walkerStep + index * 2) % tourist.route.length];
     return Math.max(Math.abs(position[0] - col), Math.abs(position[1] - row)) <= 1;
   }));
  let nearby = $derived(spots.map((spot) => ({ ...spot, steps: distanceTo(spot.solid, col, row) })).filter((spot) => spot.steps <= 1).sort((left, right) => left.steps - right.steps)[0]);
  // Keep the player centered without showing past the edge of the map, whatever the window size.
  let cameraX = $derived(Math.max(Math.min(0, viewWidth - dcColumns * tileSize), Math.min(0, viewWidth / 2 - (col + .5) * tileSize)));
  let cameraY = $derived(Math.max(Math.min(0, viewHeight - dcRows * tileSize), Math.min(0, viewHeight / 2 - (row + .5) * tileSize)));
  const washingtonSpot: Tile = { col: 9, row: 60 };
  const lincolnSpot: Tile = { col: 8, row: 29 };
  let washingtonReady = $derived(night && notebookEntries >= 100 && !washingtonGhostComplete); let lincolnReady = $derived(night && notebookEntries >= 127 && !lincolnGhostComplete);
  let nearWashingtonGhost = $derived(washingtonReady && isNear(washingtonSpot)); let nearLincolnGhost = $derived(lincolnReady && isNear(lincolnSpot));
  function nudge(horizontal: number, vertical: number) { if (paused) return; const nextCol = Math.max(2, Math.min(dcColumns - 3, col + horizontal)); const nextRow = Math.max(2, Math.min(dcRows - 3, row + vertical)); if (!isBlocked(nextCol, nextRow)) { col = nextCol; row = nextRow; } }
   function interact() { if (paused) return; if (nearWashingtonGhost) onwashington(); else if (nearLincolnGhost) onlincoln(); else if (nearbyTourist) ontourist(nearbyTourist.name); else if (nearCar) oncar(); else if (nearby) onspot(nearby.id); }
  onMount(() => { const keydown = (event: KeyboardEvent) => { if (paused || (event.target as HTMLElement)?.tagName === 'INPUT') return; if (event.key === 'ArrowLeft') { event.preventDefault(); nudge(-1, 0); } else if (event.key === 'ArrowRight') { event.preventDefault(); nudge(1, 0); } else if (event.key === 'ArrowUp') { event.preventDefault(); nudge(0, -1); } else if (event.key === 'ArrowDown') { event.preventDefault(); nudge(0, 1); } else if (['e', 'E', 'Enter'].includes(event.key)) { event.preventDefault(); interact(); } }; const walkers = window.setInterval(() => walkerStep += 1, 3600); const drive = window.setInterval(() => { if (document.hidden) return; traffic.step({ col, row }); cars = traffic.cars(); }, trafficTick); window.addEventListener('keydown', keydown, true); return () => { window.clearInterval(walkers); window.clearInterval(drive); window.removeEventListener('keydown', keydown, true); }; });
</script>

<main class:night class="dc-overworld-large dc-grid-overworld">
  <header><button onclick={onrotunda}>← ROTUNDA</button><div><p>WASHINGTON, D.C.</p><h1>NATIONAL <span>MALL</span></h1></div><b>{night ? 'NIGHT' : 'DAY'} · {timeLabel}</b></header>
  <section class="dc-large-view" bind:clientWidth={viewWidth} bind:clientHeight={viewHeight} aria-label="Explorable Washington, D.C. city map"><div class="dc-map-title" aria-hidden="true"><span>THE PEOPLE'S MAP</span><b>EXPLORE WASHINGTON</b></div><div class="dc-large-world dc-grid-plan dc-v2-plan" style={`--tile-size:${tileSize}px;transform:translate(${cameraX}px,${cameraY}px)`}>
    <div class="dc-ground"></div><div class="dc-river-tiles"><i></i><i></i><i></i></div>
    {#each roads as road}<div class="dc-street-surface" class:down={!road.horizontal} style={place(road)}></div>{/each}
    {#each bridges as bridge}<div class="dc-bridge" style={place(bridge)}></div>{/each}
    {#each intersections as box}<div class="dc-junction" class:west={!box.west} class:east={!box.east} class:north={!box.north} class:south={!box.south} style={place(box)}></div>{/each}
    {#each crosswalks as walk}<div class="dc-zebra" class:down={!walk.horizontal} style={place(walk)}></div>{/each}
    {#each buildings as building}<div class={`dc-filler ${buildingCodes[building.code]}`} style={`left:${building.art.x * tileSize}px;top:${building.art.y * tileSize}px;--building-width:${building.art.width * tileSize}px;--building-height:${building.art.height * tileSize}px`}></div>{/each}
    {#each cityProps as prop}<i class={`dc-city-prop ${propCodes[prop.code]}`} style={`left:${prop.art.x * tileSize}px;top:${prop.art.y * tileSize}px;--prop-width:${prop.art.width * tileSize}px;--prop-height:${prop.art.height * tileSize}px`}></i>{/each}
    <div class="dc-white-house-fence"></div>{#each parkedCars as car, index}<i class="dc-vehicle" style={`transform:translate(${(car.col + .5) * tileSize}px,${(car.row + .5) * tileSize}px) rotate(${car.angle}deg);--vehicle:url('/assets/dc-vehicles/${vehicleArt[index % vehicleArt.length]}.png')`}></i>{/each}
    {#each spots as spot}<button class:locked={spot.id === 'white-house' && !whiteHouseOpen} class:nearby={nearby?.id === spot.id} class={`dc-site dc-${spot.id}`} style={`left:${spot.art.x * tileSize}px;top:${spot.art.y * tileSize}px;--footprint-width:${spot.art.width * tileSize}px;--footprint-height:${spot.art.height * tileSize}px`} onclick={interact} aria-label={`Visit ${spot.label}`}><i class="dc-pack-landmark"></i><b>{spot.label}</b><small>{spot.district}</small></button>{/each}
    {#each cars as car (`${car.id}-${car.lap}`)}<i class="dc-vehicle driving" style={`--tick:${trafficTick}ms;transform:translate(${(car.col + .5) * tileSize}px,${(car.row + .5) * tileSize}px) rotate(${car.angle}deg);--vehicle:url('/assets/dc-vehicles/${car.art}.png')`}></i>{/each}
    {#each tourists as tourist, index}{@const step = (walkerStep + index * 2) % tourist.route.length}{@const position = tourist.route[step]}<button class:claimed={touristClaims.includes(touristInteractionId(tourist.name))} class="dc-path-walker dc-sprite-front dc-interactive-tourist" style={`left:${position[0] * tileSize}px;top:${position[1] * tileSize}px;--walk-delay:-${(index % 4) * .16}s;--sprite-image:url('/assets/sprites/small/${tourist.sprite}-walk.webp')`} onclick={() => ontourist(tourist.name)} aria-label={`Talk to ${tourist.name}`}><b class="tourist-name">{displayName(tourist.name)}</b>{#if !touristClaims.includes(touristInteractionId(tourist.name))}<i class="tourist-alert" aria-label="Study find available">!</i>{/if}</button>{/each}
    {#each cityWalkers as walker, index}{@const step = (walkerStep + index * 2) % walker.route.length}{@const position = walker.route[step]}<div class="dc-path-walker dc-sprite-front dc-background-local" style={`left:${position[0] * tileSize}px;top:${position[1] * tileSize}px;--sprite-image:url('/assets/sprites/small/${walker.sprite}-walk.webp')`}></div>{/each}
    {#each walkerRoutes as route, index}{@const step = (walkerStep + index * 2) % route.length}{@const position = route[step]}<div class="dc-path-walker dc-sprite-front dc-background-local" style={`left:${position[0] * tileSize}px;top:${position[1] * tileSize}px;--walk-delay:-${(index % 4) * .16}s;--sprite-image:url('/assets/sprites/small/${index % 2 ? 'female-congresswoman-1' : 'male-congressman-1'}-walk.webp')`}></div>{/each}
    <button class:nearby={nearCar} class="dc-path-walker dc-sprite-front dc-interactive-tourist" style={`left:${carOwner.col * tileSize}px;top:${carOwner.row * tileSize}px;--sprite-image:url('/assets/sprites/crowd/tourist-male-walk.png')`} onclick={oncar} aria-label="Talk to the owner of the blue car"></button>
    {#if washingtonReady}<button class:nearby={nearWashingtonGhost} class="dc-washington-ghost" style={`left:${(washingtonSpot.col + .5) * tileSize}px;top:${(washingtonSpot.row + .5) * tileSize}px`} onclick={onwashington}><i></i><b>GEORGE WASHINGTON</b><span>THE MONUMENT CALLS</span></button>{/if}{#if lincolnReady}<button class:nearby={nearLincolnGhost} class="dc-lincoln-ghost" style={`left:${(lincolnSpot.col + .5) * tileSize}px;top:${(lincolnSpot.row + .5) * tileSize}px`} onclick={onlincoln}><i></i><b>ABRAHAM LINCOLN</b><span>THE MEMORIAL CALLS</span></button>{/if}
    <Player x={col * tileSize} y={row * tileSize} skinTone={playerSkinTone} presentation={playerPresentation} party={playerParty} />
   </div>{#if nearWashingtonGhost}<button class="dc-large-prompt" tabindex="-1" onclick={interact}><b>E</b><span>SPEAK TO GEORGE WASHINGTON</span><small>WASHINGTON MONUMENT · NIGHT</small></button>{:else if nearLincolnGhost}<button class="dc-large-prompt" tabindex="-1" onclick={interact}><b>E</b><span>SPEAK TO ABRAHAM LINCOLN</span><small>LINCOLN MEMORIAL · NIGHT</small></button>{:else if nearbyTourist}<button class="dc-large-prompt" tabindex="-1" onclick={interact}><b>E</b><span>TALK TO {nearbyTourist.name.toUpperCase()}</span><small>VISITOR CONVERSATION</small></button>{:else if nearCar}<button class="dc-large-prompt" tabindex="-1" onclick={interact}><b>E</b><span>LOOK IN THE BLUE CAR</span><small>PARKED BY THE CAPITOL</small></button>{:else if nearby}<button class="dc-large-prompt" tabindex="-1" onclick={interact}><b>E</b><span>{nearby.label}</span><small>{nearby.district}</small></button>{/if}</section>
  <div class="dc-map-bottom-bar"><div><span>NOTEBOOK</span><b>{notebookEntries} / 128 ENTRIES</b></div><p>Explore landmarks, meet people, and collect civics study material.</p><button onclick={onwait}>WAIT UNTIL {night ? 'DAY' : 'NIGHT'}</button></div><div class="corner-map-controls"><button onclick={() => nudge(0, -1)}>▲</button><button onclick={() => nudge(-1, 0)}>◀</button><button class="interact" onclick={interact}>E</button><button onclick={() => nudge(1, 0)}>▶</button><button onclick={() => nudge(0, 1)}>▼</button></div>
</main>
