<script lang="ts">
  import PressRoom from './PressRoom.svelte';
  import WalkMap from './WalkMap.svelte';
  import WestWingDetails from './WestWingDetails.svelte';
  import WestWingRoom from './WestWingRoom.svelte';
  import { ovalOfficeDialogue } from './story-dialogue';
  import type { Cell, Person, Point } from './floor-plan';
  import { westWingDoors, westWingPlan, westWingStaff, westWingStart, westWingWalkers } from './west-wing-map';

  type Room = 'press' | 'prep' | 'oval' | 'lincoln' | 'office-a' | 'office-b';
  let { amendments, overrideReady, lincolnReady, fromOval = false, paused = false, playerName, playerPresentation, playerSkinTone, playerParty, onshop, onbill, onnotebook, onreturn, onovaloffice, onlincoln }: {
    amendments: string[];
    overrideReady: boolean;
    lincolnReady: boolean;
    /** Coming back out of the Oval Office puts the player at its door. */
    fromOval?: boolean;
    paused?: boolean;
    playerName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R';
    onshop: () => void; onbill: () => void; onnotebook: () => void; onreturn: () => void; onovaloffice: () => void; onlincoln: () => void;
  } = $props();

  let player = $state<Cell>((() => fromOval ? { col: 24, row: 6 } : { ...westWingStart })());
  let roomOpen = $state<Room | null>(null);
  let staffTalk = $state<{ speaker: string; text: string } | null>(null);
  const leave = () => { roomOpen = null; };

  const points = $derived<Point[]>([
    { id: 'oval', label: overrideReady ? 'OVERRIDE CHAMBER' : 'OVAL OFFICE', target: westWingDoors.oval, run: () => { if (overrideReady) roomOpen = 'oval'; else onovaloffice(); } },
    { id: 'press', label: 'PRESS ROOM', target: westWingDoors.press, run: () => roomOpen = 'press' },
    { id: 'office-a', label: 'LEGISLATIVE AFFAIRS', target: westWingDoors['office-a'], run: () => roomOpen = 'office-a' },
    { id: 'prep', label: 'PREPARATION ROOM', target: westWingDoors.prep, run: () => roomOpen = 'prep' },
    { id: 'office-b', label: 'WEST WING OPERATIONS', target: westWingDoors['office-b'], run: () => roomOpen = 'office-b' },
    { id: 'exit', label: 'RETURN TO D.C.', target: westWingDoors.exit, run: onreturn, sign: { x: 1200, y: 1555 } }
  ]);
  const people = $derived<Person[]>([
    { id: 'secretary', name: 'White House Staffer', cell: westWingStaff.secretary, sprite: 'female-congresswoman-2-light', run: () => staffTalk = { speaker: 'WHITE HOUSE STAFFER', text: ovalOfficeDialogue.hallway } },
    { id: 'officer', name: 'Front Desk Officer', cell: westWingStaff.officer, sprite: 'male-congressman-1-dark', run: () => staffTalk = { speaker: 'FRONT DESK OFFICER', text: '“Welcome to the West Wing. The Press Room and Legislative Affairs are to the left. The Preparation Room and Operations are to the right. The Oval Office is straight ahead.”' } },
    ...(lincolnReady ? [{ id: 'note', name: 'Staff Messenger', cell: westWingStaff.note, sprite: 'male-congressman-2-tan', mark: '!', run: () => { roomOpen = 'lincoln'; } }] : [])
  ]);
</script>

{#snippet details()}<WestWingDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>THE WHITE HOUSE</p><h1>WEST <span>WING</span></h1><b>Get ready, then meet the President · Walk to a door and press E</b></header>
  <WalkMap label="West Wing map" plan={westWingPlan} {details} walkers={westWingWalkers} bind:player {points} {people} paused={paused || roomOpen !== null || staffTalk !== null} {playerName} {playerPresentation} {playerSkinTone} {playerParty} />
</main>

{#if roomOpen === 'press'}<PressRoom {amendments} onreturn={leave} />{/if}
{#if roomOpen === 'office-a'}<WestWingRoom room="legislative" {amendments} {onnotebook} {onbill} {onshop} onreturn={leave} />{/if}
{#if roomOpen === 'office-b'}<WestWingRoom room="operations" {amendments} {onnotebook} {onbill} {onshop} onreturn={leave} />{/if}
{#if roomOpen === 'prep'}<WestWingRoom room="preparation" {amendments} {onnotebook} {onbill} {onshop} onreturn={leave} />{/if}
{#if roomOpen === 'oval'}<div class="modal-backdrop"><dialog class="west-wing-room oval-confirm" open><p class="eyebrow">OVAL OFFICE DOOR</p><h2>READY TO FINALIZE THE OVERRIDE?</h2><p>You have two-thirds of both chambers. Go in, and the bill becomes law without the President’s signature.</p><div class="prep-actions"><button class="primary" onclick={onovaloffice}>ENTER OVERRIDE CHAMBER →</button><button onclick={() => roomOpen = null}>NOT YET</button></div></dialog></div>{/if}
{#if roomOpen === 'lincoln'}<div class="modal-backdrop"><dialog class="west-wing-room" open><p class="eyebrow">A NOTE FROM THE STAFF</p><h2>ONE FINAL STOP</h2><p>The staffer notices your nearly complete Notebook. “Before the Oval Office, you may want to visit the Lincoln Memorial.”</p><div class="prep-actions"><button class="primary" onclick={onlincoln}>VISIT LINCOLN MEMORIAL →</button><button onclick={() => roomOpen = null}>RETURN TO HALLWAY</button></div></dialog></div>{/if}
{#if staffTalk}<div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-label={staffTalk.speaker}><p class="eyebrow">{staffTalk.speaker}</p><p>{staffTalk.text}</p><button class="primary" onclick={() => staffTalk = null}>THANK YOU →</button></dialog></div>{/if}
