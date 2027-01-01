<script lang="ts">
  import { onMount } from 'svelte';
  import { houseStart, worldHeight, worldWidth, type Encounter } from './game';
  import HouseCrowd from './HouseCrowd.svelte';
  import Npc from './Npc.svelte';
  import Player from './Player.svelte';
  import { clampGridPosition, snapToGrid } from './grid';
  import { houseFloors, houseRostrum, houseTileSize, houseWallRuns, isHouseTileWalkable } from './house-map';
  import { defaultHouseLayout, housePropLabels, housePropLayer, housePropTypes, isHouseLayout, solidPropTiles, type HouseLayout, type HouseProp, type HousePropType } from './house-layout';

  const tileSize = houseTileSize;
  // Movement limits, in whole tiles, so the character always stands on the grid.
  const minX = 4 * tileSize;
  const maxX = 186 * tileSize;
  const minY = 3 * tileSize;
  const maxY = 39 * tileSize;

  let {
    encounters,
    playerX,
    playerY,
    playerSkinTone = '#d8a57c',
    playerPresentation = 'female',
    playerParty = 'D',
    completed,
    locked,
    held = [],
    paused,
    interactionBlocked = false,
    houseLayout = defaultHouseLayout,
    builderRequested = false,
    onmove,
    oninteract,
    onzone,
    onbuilderclose,
    onlayoutchange
  }: {
    encounters: Encounter[];
    playerX: number;
    playerY: number;
    playerSkinTone?: string;
    playerPresentation?: 'female' | 'male';
    playerParty?: 'D' | 'R';
    completed: string[];
    locked: string[];
    held?: string[];
    paused: boolean;
    interactionBlocked?: boolean;
    houseLayout?: HouseLayout;
    builderRequested?: boolean;
    onmove: (x: number, y: number) => void;
    oninteract: (encounter: Encounter) => void;
    onzone?: (zone: string) => void;
    onbuilderclose?: () => void;
    onlayoutchange?: (layout: HouseLayout) => void;
  } = $props();

  let viewport: HTMLDivElement;
  let directionX = 0;
  let directionY = 0;
  let frame = 0;
  let lastGridStep = 0;
  let wasPaused = false;
  let builderUnlocked = $state(false);
  let builderPassword = $state('');
  let builderError = $state('');
  let selectedPropType = $state<HousePropType>('desk');
  let selectedPropId = $state<string | null>(null);
  let undoLayout = $state<HouseLayout | null>(null);
  let importInput = $state<HTMLInputElement>();
  let selectedProp = $derived(houseLayout.props.find((prop) => prop.id === selectedPropId));
  const roomAssignments: Record<string, { x: number; y: number }> = {
    'wren-castellano': { x: 4512, y: 912 }, 'alma-judd': { x: 3552, y: 720 },
    'dez-okonkwo': { x: 5472, y: 720 }, 'fritz-callahan': { x: 3072, y: 912 },
    'sarah-sterling': { x: 5952, y: 912 }, 'selena-marsh': { x: 8496, y: 528 },
    'priya-anand': { x: 720, y: 528 }, 'hank-delgado': { x: 2592, y: 1104 },
    'naomi-cho': { x: 7632, y: 1056 }, 'otis-reinholt': { x: 4032, y: 1104 },
    'robin-yates': { x: 816, y: 624 }, 'marv-tillson': { x: 6432, y: 1104 },
    'gus-whitfield': { x: 1488, y: 816 }, 'cyrus-boone': { x: 7728, y: 816 },
    'marcus-vance': { x: 4992, y: 624 }, 'diane-okafor': { x: 8496, y: 624 },
    'ines-falkenrath': { x: 1488, y: 1056 }, 'earl-pruitt': { x: 6912, y: 912 },
    'tom-bracewell': { x: 5952, y: 624 }, 'ada-boykin': { x: 1536, y: 1248 },
    'silas-kroft': { x: 7584, y: 1248 }, 'clem-osgood': { x: 6720, y: 1104 }
  };
  let gridEncounters = $derived(encounters.map((encounter) => ({
    ...encounter,
    x: roomAssignments[encounter.id]?.x ?? snapToGrid(encounter.x, tileSize),
    y: roomAssignments[encounter.id]?.y ?? snapToGrid(encounter.y, tileSize)
  })));
  let gridPlayerX = $derived(clampGridPosition(playerX, minX, maxX, tileSize));
  let gridPlayerY = $derived(clampGridPosition(playerY, minY, maxY, tileSize));
  let nearby = $derived(
    gridEncounters
      .map((encounter) => ({ encounter, distance: Math.hypot(encounter.x - gridPlayerX, encounter.y - gridPlayerY) }))
      .filter(({ distance }) => distance <= tileSize * 1.5)
      .sort((left, right) => left.distance - right.distance)[0]?.encounter
  );
  // Points a new Representative to Wren until that first conversation is finished.
  let guide = $derived(gridEncounters.find((encounter) => encounter.id === 'wren-castellano' && !completed.includes(encounter.id) && !locked.includes(encounter.id)));
  let guideSteps = $derived(guide ? Math.round(Math.hypot(guide.x - gridPlayerX, guide.y - gridPlayerY) / tileSize) : 0);
  let guideAngle = $derived(guide ? Math.atan2(guide.y - gridPlayerY, guide.x - gridPlayerX) * 180 / Math.PI : 0);
  const mapZones = [
    { id: 'west-caucus', x: 1152, y: 528, label: 'ENTER DEMOCRATIC CAUCUS' },
    { id: 'east-caucus', x: 7968, y: 528, label: 'ENTER REPUBLICAN CAUCUS' },
    { id: 'west-cloakroom', x: 1824, y: 528, label: 'ENTER DEMOCRATIC CLOAKROOM' },
    { id: 'east-cloakroom', x: 7296, y: 528, label: 'ENTER REPUBLICAN CLOAKROOM' },
    { id: 'committee', x: 4608, y: 1584, label: 'ENTER COMMITTEE MARKUP' },
    { id: 'rotunda', x: 4608, y: 1776, label: 'ROTUNDA HALL' },
    { id: 'dc', x: 4608, y: 1872, label: 'EXIT TO D.C.' },
    { id: 'house-papers', x: 3024, y: 576, label: 'FLOOR PAPERS' },
    { id: 'house-ledger', x: 6240, y: 1056, label: 'VOTE LEDGER' },
    { id: 'house-briefing', x: 5760, y: 576, label: 'BRIEFING TABLE' },
    { id: 'house-board-west', x: 1488, y: 816, label: 'DEMOCRATIC CLOAKROOM BOARD' },
    { id: 'house-board-east', x: 7728, y: 816, label: 'REPUBLICAN CLOAKROOM BOARD' },
    { id: 'house-board-south', x: 7008, y: 1776, label: 'HALLWAY MESSAGE BOARD' },
    { id: 'ben-venello', x: 4704, y: 480, label: 'MR. BEN VENELLO' }
  ];
  let gridZones = $derived(mapZones.map((zone) => ({
    ...zone,
    x: snapToGrid(zone.x, tileSize),
    y: snapToGrid(zone.y, tileSize)
  })));
  let nearbyZone = $derived(gridZones.find((zone) => Math.hypot(zone.x - gridPlayerX, zone.y - gridPlayerY) <= tileSize * 1.5));

  // The three study tables and two study boards are part of the map, not the editable layout.
  const fixtures = [
    { column: 61, row: 10, columns: 3, rows: 2 },
    { column: 118, row: 10, columns: 3, rows: 2 },
    { column: 128, row: 20, columns: 3, rows: 2 },
    { column: 29, row: 15, columns: 2, rows: 2 },
    { column: 159, row: 15, columns: 2, rows: 2 }
  ];
  const isFixture = (column: number, row: number) =>
    fixtures.some((item) => column >= item.column && column < item.column + item.columns && row >= item.row && row < item.row + item.rows);
  let furniture = $derived(solidPropTiles(houseLayout, tileSize));

  function isWalkable(x: number, y: number) {
    const column = Math.round(x / tileSize);
    const row = Math.round(y / tileSize);
    return isHouseTileWalkable(column, row) && !isFixture(column, row) && !furniture.has(`${column},${row}`);
  }

  // Tiles the background crowd leaves clear so named people, doors, and boards stay easy to see.
  let reservedTiles = $derived(new Set([...gridEncounters, ...gridZones].map(({ x, y }) => `${x / tileSize},${y / tileSize}`)));

  function isOpenForCrowd(column: number, row: number) {
    return isWalkable(column * tileSize, row * tileSize)
      && !reservedTiles.has(`${column},${row}`)
      && !(column === gridPlayerX / tileSize && row === gridPlayerY / tileSize);
  }

  function move() {
    if ((directionX || directionY) && !paused && performance.now() - lastGridStep >= 130) {
      lastGridStep = performance.now();
      const nextX = clampGridPosition(playerX + directionX * tileSize, minX, maxX, tileSize);
      const nextY = clampGridPosition(playerY + directionY * tileSize, minY, maxY, tileSize);
      if (isWalkable(nextX, nextY)) onmove(nextX, nextY);
      else if (directionX && isWalkable(nextX, playerY)) onmove(nextX, playerY);
      else if (directionY && isWalkable(playerX, nextY)) onmove(playerX, nextY);
    }
    frame = requestAnimationFrame(move);
  }

  function setDirection(x: number, y: number) {
    directionX = x;
    directionY = y;
  }

  function nudge(x: number, y: number) {
    if (paused) return;
    lastGridStep = performance.now();
    const nextX = clampGridPosition(playerX + x * tileSize, minX, maxX, tileSize);
    const nextY = clampGridPosition(playerY + y * tileSize, minY, maxY, tileSize);
    if (isWalkable(nextX, nextY)) onmove(nextX, nextY);
  }

  function releaseDialogFocus() {
    requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur());
  }

  function copyLayout(layout: HouseLayout): HouseLayout {
    return { ...layout, props: layout.props.map((prop) => ({ ...prop })) };
  }

  function applyLayout(layout: HouseLayout) {
    onlayoutchange?.(layout);
  }

  function editLayout(change: (layout: HouseLayout) => HouseLayout) {
    undoLayout = copyLayout(houseLayout);
    applyLayout(change(copyLayout(houseLayout)));
  }

  function unlockBuilder() {
    if (builderPassword !== 'candy') { builderError = 'That password does not unlock Map Builder.'; return; }
    builderUnlocked = true;
    builderPassword = '';
    builderError = '';
  }

  function closeBuilder() {
    builderUnlocked = false;
    builderPassword = '';
    builderError = '';
    selectedPropId = null;
    onbuilderclose?.();
  }

  function placeProp() {
    const prop: HouseProp = {
      id: `house-prop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: selectedPropType,
      x: gridPlayerX,
      y: gridPlayerY,
      width: 1,
      height: 1,
      rotation: 0,
      mirrored: false
    };
    editLayout((layout) => ({ ...layout, props: [...layout.props, prop] }));
    selectedPropId = prop.id;
  }

  function moveSelected(horizontal: number, vertical: number) {
    if (!selectedProp) return;
    editLayout((layout) => ({ ...layout, props: layout.props.map((prop) => prop.id === selectedProp.id ? { ...prop, x: Math.max(0, prop.x + horizontal * tileSize), y: Math.max(0, prop.y + vertical * tileSize) } : prop) }));
  }

  function resizeSelected(widthChange: number, heightChange: number) {
    if (!selectedProp) return;
    editLayout((layout) => ({ ...layout, props: layout.props.map((prop) => prop.id === selectedProp.id ? { ...prop, width: Math.max(1, Math.min(12, prop.width + widthChange)), height: Math.max(1, Math.min(12, prop.height + heightChange)) } : prop) }));
  }

  function rotateSelected() {
    if (!selectedProp) return;
    editLayout((layout) => ({ ...layout, props: layout.props.map((prop) => prop.id === selectedProp.id ? { ...prop, rotation: (prop.rotation + 90) % 360 } : prop) }));
  }

  function mirrorSelected() {
    if (!selectedProp) return;
    editLayout((layout) => ({ ...layout, props: layout.props.map((prop) => prop.id === selectedProp.id ? { ...prop, mirrored: !prop.mirrored } : prop) }));
  }

  function duplicateSelected() {
    if (!selectedProp) return;
    const duplicate = { ...selectedProp, id: `house-prop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, x: selectedProp.x + tileSize };
    editLayout((layout) => ({ ...layout, props: [...layout.props, duplicate] }));
    selectedPropId = duplicate.id;
  }

  function deleteSelected() {
    if (!selectedProp) return;
    editLayout((layout) => ({ ...layout, props: layout.props.filter((prop) => prop.id !== selectedProp.id) }));
    selectedPropId = null;
  }

  function undo() {
    if (!undoLayout) return;
    const current = copyLayout(houseLayout);
    applyLayout(undoLayout);
    undoLayout = current;
  }

  function exportLayout() {
    const file = new Blob([JSON.stringify(houseLayout, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'capitol-hill-crawler-house-layout.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  function importLayout(event: Event) {
    const file = (event.currentTarget as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const layout = JSON.parse(String(reader.result));
        if (!isHouseLayout(layout)) throw new Error('Invalid layout');
        editLayout(() => layout);
        selectedPropId = null;
      } catch { builderError = 'That file is not a valid House layout export.'; }
      if (importInput) importInput.value = '';
    };
    reader.readAsText(file);
  }

  function interact() {
    if (paused || interactionBlocked) return;
    if (nearby && !completed.includes(nearby.id) && !locked.includes(nearby.id)) oninteract(nearby);
    else if (nearbyZone) onzone?.(nearbyZone.id);
  }

  function interactWith(encounter: Encounter) {
    if (!paused && !interactionBlocked && !completed.includes(encounter.id) && !locked.includes(encounter.id)) oninteract(encounter);
  }

  onMount(() => {
    const keydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      // Dialog buttons can retain focus after closing. Only text-entry controls should
      // suppress map movement; buttons must not trap the player in place.
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.tagName === 'SELECT') return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); nudge(-1, 0); }
      if (event.key === 'ArrowRight') { event.preventDefault(); nudge(1, 0); }
      if (event.key === 'ArrowUp') { event.preventDefault(); nudge(0, -1); }
      if (event.key === 'ArrowDown') { event.preventDefault(); nudge(0, 1); }
      if (['e', 'E', 'Enter'].includes(event.key) && !paused) { event.preventDefault(); interact(); }
    };
    const keyup = (event: KeyboardEvent) => {
      // Always clear movement on release. A dialog input may have received keydown,
      // but focus can change before keyup when the dialog closes.
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) { event.preventDefault(); setDirection(0, 0); }
    };
    const clearDirection = () => setDirection(0, 0);
    // Capture keys before a previously focused dialog button can consume them.
    window.addEventListener('keydown', keydown, true);
    window.addEventListener('keyup', keyup, true);
    window.addEventListener('blur', clearDirection);
    document.addEventListener('visibilitychange', clearDirection);
    frame = requestAnimationFrame(move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', keydown, true);
      window.removeEventListener('keyup', keyup, true);
      window.removeEventListener('blur', clearDirection);
      document.removeEventListener('visibilitychange', clearDirection);
    };
  });

  $effect(() => {
    // A saved position from an older map can land inside a wall; return it to the chamber.
    // Furniture is not checked, so placing a prop in Map Builder does not move the character.
    if (!isHouseTileWalkable(gridPlayerX / tileSize, gridPlayerY / tileSize)) onmove(houseStart.x, houseStart.y);
    else if (playerX !== gridPlayerX || playerY !== gridPlayerY) onmove(gridPlayerX, gridPlayerY);
  });

  $effect(() => {
    if (paused) setDirection(0, 0);
    if (wasPaused && !paused) {
      requestAnimationFrame(() => {
        (document.activeElement as HTMLElement | null)?.blur();
        viewport?.focus({ preventScroll: true });
      });
    }
    wasPaused = paused;
  });

  $effect(() => {
    if (viewport) {
      viewport.scrollTo({ left: Math.max(0, playerX - viewport.clientWidth / 2), top: Math.max(0, playerY - viewport.clientHeight / 2), behavior: 'smooth' });
    }
  });
</script>

  <div class="viewport illustrated-house" bind:this={viewport} tabindex="-1">
    <div class="world grid-world house-spec-world" style={`width:${worldWidth}px;height:${worldHeight}px;--tile-size:${tileSize}px`}>
    <div class="house-spec-title" aria-hidden="true"><span>U.S. CAPITOL</span><b>HOUSE OF REPRESENTATIVES</b></div>
    {#each houseFloors as floor}<div class={`house-sheet-floor floor-${floor.id}`} style={`left:${floor.column * tileSize}px;top:${floor.row * tileSize}px;width:${floor.columns * tileSize}px;height:${floor.rows * tileSize}px`} aria-hidden="true"></div>{/each}
    <div class="house-spec-room west-caucus-spec"><b>DEMOCRATIC CAUCUS</b></div><div class="house-spec-room east-caucus-spec"><b>REPUBLICAN CAUCUS</b></div>
    <div class="house-spec-room west-cloakroom-spec"><b>DEMOCRATIC CLOAKROOM</b></div><div class="house-spec-room east-cloakroom-spec"><b>REPUBLICAN CLOAKROOM</b></div>
    <div class="house-spec-door door-west-caucus">DEMOCRATIC CAUCUS</div><div class="house-spec-door door-east-caucus">REPUBLICAN CAUCUS</div><div class="house-spec-door door-west-cloak">DEMOCRATIC CLOAKROOM</div><div class="house-spec-door door-east-cloak">REPUBLICAN CLOAKROOM</div>
    <div class="house-rostrum" style={`left:${houseRostrum.column * tileSize}px;top:${houseRostrum.row * tileSize}px;width:${houseRostrum.columns * tileSize}px;height:${houseRostrum.rows * tileSize}px`} role="img" aria-label="Speaker's rostrum"></div>
    <div class="house-spec-connector"></div><div class="house-spec-committee">COMMITTEE MARKUP</div><div class="house-spec-hallway"><b>ROTUNDA HALLWAY</b><span>EXIT TO D.C. ↓</span></div>
    {#each houseWallRuns as [row, start, end]}<div class="house-wall-run" style={`left:${start * tileSize}px;top:${row * tileSize}px;width:${(end - start + 1) * tileSize}px`} aria-hidden="true"></div>{/each}
    <div class="house-spec-prop papers-prop"><span>FLOOR PAPERS</span></div><div class="house-spec-prop ledger-prop"><span>VOTE LEDGER</span></div><div class="house-spec-prop briefing-prop"><span>BRIEFING TABLE</span></div>
    <div class="message-board house-board-west" aria-hidden="true"><b>STUDY BOARD</b><i></i><i></i></div><div class="message-board house-board-east" aria-hidden="true"><b>STUDY BOARD</b><i></i><i></i></div><div class="message-board house-board-south" aria-hidden="true"><b>FLOOR NOTES</b><i></i><i></i></div>
    <div class="house-ben" aria-hidden="true"><i></i><b>MR. BEN VENELLO</b></div>
    {#each houseLayout.props as prop}<button class:selected={selectedPropId === prop.id} class={`placed-house-prop prop-${prop.type} layer-${housePropLayer(prop.type)}`} class:in-blue-room={prop.y < 1344 && prop.x < 1776} class:in-red-room={prop.y < 1344 && prop.x >= 7392} tabindex={builderUnlocked ? 0 : -1} aria-hidden={!builderUnlocked} style={`left:${prop.x}px;top:${prop.y}px;--prop-width:${prop.width * tileSize}px;--prop-height:${prop.height * tileSize}px;--prop-rotation:${prop.rotation}deg;--prop-mirror:${prop.mirrored ? -1 : 1}`} onclick={() => { if (builderUnlocked) selectedPropId = prop.id; }} aria-label={builderUnlocked ? `Select ${housePropLabels[prop.type]}` : housePropLabels[prop.type]}></button>{/each}
    <HouseCrowd isOpen={isOpenForCrowd} {paused} />
    {#each gridEncounters as encounter}
      <Npc {encounter} completed={completed.includes(encounter.id)} locked={locked.includes(encounter.id)} onHold={held.includes(encounter.id)} nearby={!interactionBlocked && nearby?.id === encounter.id} {paused} oninteract={interactWith} />
    {/each}
    <Player x={gridPlayerX} y={gridPlayerY} skinTone={playerSkinTone} presentation={playerPresentation} party={playerParty} />
    {#if guide}
      <div class="start-here" style={`left:${guide.x}px;top:${guide.y}px`} aria-hidden="true"><b>START HERE</b></div>
      {#if guideSteps > 6 && !nearby && !nearbyZone}<div class="guide-arrow" style={`left:${gridPlayerX}px;top:${gridPlayerY - 92}px`}><i style={`transform:rotate(${guideAngle}deg)`} aria-hidden="true">➤</i>FIND WREN · {guideSteps} STEPS</div>{/if}
    {/if}
    {#if nearbyZone && !nearby && !interactionBlocked}<button class="zone-prompt" tabindex="-1" onclick={interact}>E · {nearbyZone.label}</button>{/if}
  </div>
</div>

{#if builderRequested}<aside class="house-builder" aria-label="House Map Builder">
  {#if !builderUnlocked}
    <h2>MAP BUILDER</h2><p>Enter the builder password to edit the House layout.</p>
    <input type="password" bind:value={builderPassword} onkeydown={(event) => event.key === 'Enter' && unlockBuilder()} aria-label="Map Builder password" />
    {#if builderError}<p class="builder-error">{builderError}</p>{/if}
    <button class="builder-primary" onclick={unlockBuilder}>UNLOCK</button><button onclick={closeBuilder}>CANCEL</button>
  {:else}
    <header><div><p>MAP BUILDER</p><h2>HOUSE LAYOUT</h2></div><button onclick={closeBuilder}>LOCK</button></header>
    <label>PROP<select bind:value={selectedPropType}>{#each housePropTypes as type}<option value={type}>{housePropLabels[type]}</option>{/each}</select></label>
    <button class="builder-primary" onclick={placeProp}>PLACE AT CHARACTER</button>
    <p class="builder-location">Character tile: {gridPlayerX / tileSize}, {gridPlayerY / tileSize}</p>
    {#if selectedProp}<section class="builder-selection"><p>SELECTED: {housePropLabels[selectedProp.type]}</p><div class="builder-grid"><button onclick={() => moveSelected(0, -1)}>UP</button><button onclick={() => moveSelected(-1, 0)}>LEFT</button><button onclick={() => moveSelected(1, 0)}>RIGHT</button><button onclick={() => moveSelected(0, 1)}>DOWN</button></div><div class="builder-actions"><button onclick={() => resizeSelected(-1, 0)}>WIDTH -</button><button onclick={() => resizeSelected(1, 0)}>WIDTH +</button><button onclick={() => resizeSelected(0, -1)}>HEIGHT -</button><button onclick={() => resizeSelected(0, 1)}>HEIGHT +</button><button onclick={rotateSelected}>ROTATE</button><button onclick={mirrorSelected}>MIRROR</button><button onclick={duplicateSelected}>DUPLICATE</button><button class="danger" onclick={deleteSelected}>DELETE</button></div><small>{selectedProp.width} x {selectedProp.height} tiles · {selectedProp.rotation} degrees · {selectedProp.mirrored ? 'mirrored' : 'normal'}</small></section>{:else}<p class="builder-location">Place a prop, then click it to move, resize, rotate, duplicate, or delete it.</p>{/if}
    <div class="builder-actions"><button disabled={!undoLayout} onclick={undo}>UNDO</button><button onclick={exportLayout}>EXPORT LAYOUT</button><button onclick={() => importInput?.click()}>IMPORT LAYOUT</button><button class="danger" onclick={() => { if (confirm('Clear all custom House props?')) { editLayout((layout) => ({ ...layout, props: [] })); selectedPropId = null; } }}>CLEAR PROPS</button></div>
    <input class="builder-file" bind:this={importInput} type="file" accept="application/json" onchange={importLayout} />
    {#if builderError}<p class="builder-error">{builderError}</p>{/if}
  {/if}
</aside>{/if}

<div class="map-accessibility-controls">
  <button onclick={() => { releaseDialogFocus(); onmove(houseStart.x, houseStart.y); }}>RESET TO CHAMBER</button>
  <button disabled={interactionBlocked || (!nearby && !nearbyZone)} onclick={() => { releaseDialogFocus(); interact(); }}>{nearbyZone && !nearby ? nearbyZone.label : 'INTERACT NEAREST'}</button>
  <button onclick={() => nudge(0, -1)}>UP</button><button onclick={() => nudge(0, 1)}>DOWN</button><button onclick={() => nudge(-1, 0)}>LEFT</button><button onclick={() => nudge(1, 0)}>RIGHT</button>
</div>

<div class="corner-map-controls" aria-label="House map controls">
  <button aria-label="Move up" onclick={() => nudge(0, -1)}>▲</button><button aria-label="Move left" onclick={() => nudge(-1, 0)}>◀</button><button class="interact" aria-label="Interact" onclick={interact}>E</button><button aria-label="Move right" onclick={() => nudge(1, 0)}>▶</button><button aria-label="Move down" onclick={() => nudge(0, 1)}>▼</button>
</div>

<details class="leader-directory">
  <summary>HOUSE LEADER DIRECTORY</summary>
  <div>{#each encounters.filter((encounter) => !completed.includes(encounter.id) && !locked.includes(encounter.id)) as encounter}<button onclick={() => interactWith(encounter)}>{encounter.name}</button>{/each}</div>
</details>

<style>
  .start-here { position: absolute; z-index: 8; width: 132px; height: 132px; transform: translate(-50%, -50%); border: 5px solid #f1ca69; border-radius: 50%; background: rgba(241, 202, 105, .28); pointer-events: none; animation: start-glow 1.4s ease-in-out infinite; }
  .start-here b { position: absolute; left: 50%; bottom: -46px; padding: 6px 10px; transform: translateX(-50%); color: #17233a; border: 3px solid #fff0c8; background: #f1ca69; font: 800 .95rem 'Pixelify Sans', sans-serif; white-space: nowrap; }
  .guide-arrow { position: absolute; z-index: 11; display: flex; align-items: center; gap: 8px; padding: 6px 10px; transform: translate(-50%, -50%); color: #17233a; border: 3px solid #fff0c8; background: #f1ca69; font: 800 .8rem 'Pixelify Sans', sans-serif; white-space: nowrap; pointer-events: none; }
  .guide-arrow i { font-style: normal; font-size: 1.2rem; line-height: 1; }
  @keyframes start-glow { 50% { box-shadow: 0 0 0 12px rgba(241, 202, 105, .25); } }
  @media (prefers-reduced-motion: reduce) { .start-here { animation: none; } }
</style>
