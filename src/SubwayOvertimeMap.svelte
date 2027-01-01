<script lang="ts">
  import SubwayDetails from './SubwayDetails.svelte';
  import WalkMap from './WalkMap.svelte';
  import type { Cell, Person, Point } from './floor-plan';
  import { rogueCells, scoutStaff, subwayPlan, subwayStart, subwayWalkers } from './senate-map';

  let { gridlock, completedNodes, superPacAvailable, paused = false, playerName, playerPresentation, playerSkinTone, playerParty, onnode, onusesuperpac, onscout, onreturn }: { gridlock: boolean; completedNodes: number[]; superPacAvailable: boolean; paused?: boolean; playerName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R'; onnode: (id: number) => void; onusesuperpac: () => void; onscout: (id: 'augustus-kane' | 'lucia-marchetti') => void; onreturn: () => void } = $props();
  let player = $state<Cell>({ ...subwayStart });
  const rogueSprites = ['male-congressman-1-brown', 'female-congresswoman-2-dark', 'male-congressman-2-tan', 'female-congresswoman-1-light', 'male-congressman-1-light', 'female-congresswoman-2-brown', 'male-congressman-2-dark', 'female-congresswoman-1-medium', 'male-congressman-1-medium', 'female-congresswoman-2-tan'];
  const points: Point[] = [{ id: 'exit', label: 'STAIRS TO THE SENATE', target: { col: 2, row: 4 }, run: () => onreturn() }];
  const people = $derived<Person[]>([
    { id: 'kane-staffer', name: 'Cloakroom Staffer', cell: scoutStaff['augustus-kane'].route[0], ...scoutStaff['augustus-kane'], mark: '!', run: () => onscout('augustus-kane') },
    { id: 'press-intern', name: 'Press Row Intern', cell: scoutStaff['lucia-marchetti'].route[0], ...scoutStaff['lucia-marchetti'], mark: '!', run: () => onscout('lucia-marchetti') },
    // Rogue senators wait on the platform only while the Senate is in Gridlock.
    ...(gridlock ? rogueCells.map((cell, index) => {
      const done = completedNodes.includes(index + 1);
      return { id: `rogue-${index + 1}`, name: `Rogue Senator ${index + 1}`, prompt: `ROGUE SENATOR ${index + 1}`, cell, sprite: rogueSprites[index], mark: done ? '✓' : '?', disabled: done, run: () => onnode(index + 1) };
    }) : [])
  ]);
</script>

{#snippet details()}<SubwayDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>{gridlock ? 'SENATE OVERTIME' : 'SENATE CLOAKROOM'}</p><h1>CAPITOL <span>SUBWAY</span></h1><b>{gridlock ? `${completedNodes.length} / 10 rogue senators won over` : 'Staff contacts are here now. Rogue senators arrive only after a failed filibuster.'}</b></header>
  <WalkMap label="Capitol Subway station map" plan={subwayPlan} {details} walkers={subwayWalkers} bind:player {points} {people} {paused} {playerName} {playerPresentation} {playerSkinTone} {playerParty} />
  {#if gridlock && superPacAvailable}<div class="rotunda-station-list"><button onclick={onusesuperpac}>USE SUPER PAC · CLEAR 5 ROGUE SENATORS</button></div>{/if}
</main>
