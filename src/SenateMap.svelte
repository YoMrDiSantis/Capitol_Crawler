<script lang="ts">
  import type { Encounter } from './game';
  import SenateDetails from './SenateDetails.svelte';
  import WalkMap from './WalkMap.svelte';
  import { tile, type Cell, type Person, type Point } from './floor-plan';
  import { senateDoors, senatePlan, senateStaff, senateStart, senateWalkers, senatorCells } from './senate-map';

  let {
    encounters, completed, locked, held, paused = false, playerName, playerSkinTone, playerPresentation, playerParty = 'D', playerX, playerY,
    onmove, oninteract, onrotunda, onarchive, onovertime, onprop, leadershipOfficeClosed = false
  }: {
    encounters: Encounter[];
    completed: string[];
    locked: string[];
    held: string[];
    paused?: boolean;
    playerName: string;
    playerSkinTone: string;
    playerPresentation: 'female' | 'male';
    playerParty?: 'D' | 'R';
    playerX: number;
    playerY: number;
    onmove: (x: number, y: number) => void;
    oninteract: (encounter: Encounter) => void;
    onrotunda: () => void;
    onarchive: () => void;
    onovertime: () => void;
    onprop: (id: string) => void;
    leadershipOfficeClosed?: boolean;
  } = $props();

  // Come back to the spot the player left, or to the lobby when there is none.
  function arrival(): Cell {
    const cell = { col: Math.round(playerX / tile), row: Math.round(playerY / tile) };
    return senatePlan.isOpen(cell.col, cell.row) ? cell : { ...senateStart };
  }
  let player = $state<Cell>(arrival());

  const sprites: Record<string, string> = {
    'regina-alvarez': 'regina-alvarez', 'eleanor-vance': 'eleanor-vance', 'augustus-kane': 'augustus-kane', 'lucia-marchetti': 'lucia-marchetti',
    'walt-iverson': 'male-congressman-1-light', 'bee-nakamura': 'female-congresswoman-2-light', 'roland-fitch': 'male-congressman-2-brown',
    'corinne-vasquez': 'female-congresswoman-1-tan', 'del-ashworth': 'male-congressman-2-light', 'priya-okafor-lin': 'female-congresswoman-2-medium'
  };
  const prop = (id: string) => senatePlan.props.find((item) => item.id === id)!;
  const points = $derived<Point[]>([
    { id: 'archive', label: 'ARCHIVE BASEMENT', target: senateDoors.archive, run: onarchive },
    { id: 'overtime', label: 'CLOAKROOM / SUBWAY', target: senateDoors.overtime, run: onovertime },
    { id: 'leadership', label: leadershipOfficeClosed ? 'LEADERSHIP OFFICE · LOCKED' : 'LEADERSHIP CORRIDOR', target: senateDoors.leadership, run: () => onprop(leadershipOfficeClosed ? 'leadership-office-locked' : 'leadership-office') },
    { id: 'rotunda', label: 'RETURN TO ROTUNDA', target: senateDoors.rotunda, run: onrotunda, sign: { x: 1400, y: 1862 } },
    { id: 'senate-clerk', label: "CLERK'S TABLE", target: prop('senate-clerk'), run: () => onprop('senate-clerk') },
    { id: 'senate-papers', label: 'FLOOR PAPERS', target: prop('senate-papers'), run: () => onprop('senate-papers') },
    { id: 'senate-ledger', label: 'VOTE LEDGER', target: prop('senate-ledger'), run: () => onprop('senate-ledger') },
    { id: 'senate-board-west', label: 'WEST GALLERY MESSAGE BOARD', target: senateDoors['senate-board-west'], run: () => onprop('senate-board-west') },
    { id: 'senate-board-east', label: 'EAST GALLERY MESSAGE BOARD', target: senateDoors['senate-board-east'], run: () => onprop('senate-board-east') }
  ]);
  const people = $derived<Person[]>([
    ...encounters.map((encounter) => {
      const done = completed.includes(encounter.id);
      const shut = locked.includes(encounter.id);
      return { id: encounter.id, name: encounter.name, cell: senatorCells[encounter.id], sprite: sprites[encounter.id], mark: done ? '✓' : shut ? '×' : held.includes(encounter.id) ? 'H' : '!', disabled: done || shut, run: () => oninteract(encounter) };
    }),
    { id: 'senate-staff', name: 'Floor Staff', cell: senateStaff['senate-staff'], sprite: 'male-congressman-1-tan', run: () => onprop('senate-staff') },
    { id: 'senate-page', name: 'Senate Page', cell: senateStaff['senate-page'], sprite: 'female-congresswoman-1-brown', run: () => onprop('senate-page') }
  ]);
</script>

{#snippet details()}<SenateDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>UNITED STATES SENATE</p><h1>SENATE <span>CHAMBER</span></h1><b>100 desks, one for every senator · Walk to a person and press E</b></header>
  <WalkMap label="Senate chamber map" plan={senatePlan} {details} walkers={senateWalkers} bind:player {points} {people} {paused} {playerName} {playerPresentation} {playerSkinTone} {playerParty} onstep={() => onmove(player.col * tile, player.row * tile)} />
</main>
