<script lang="ts">
  import CampaignLedger, { type LedgerLine, type LedgerStep } from './CampaignLedger.svelte';
  import OvalOfficeDetails from './OvalOfficeDetails.svelte';
  import Speaker from './Speaker.svelte';
  import WalkMap from './WalkMap.svelte';
  import type { Cell, Person, Point } from './floor-plan';
  import { ovalOfficeExit, ovalOfficeFamily, ovalOfficePlan, ovalOfficeStart } from './oval-office-map';
  import { ovalRoomTalk } from './story-dialogue';

  let { stage, showIntro, paused = false, score, lines, steps, locked, cheated, playerName, playerPresentation, playerSkinTone, playerParty, onintro, onmeeting, onlock, onreturn }: {
    /** Where the bill stands. It decides what the President and Sutton say. */
    stage: 'before' | 'vetoed' | 'law' | 'override-law';
    /** The arrival video plays the first time the player walks in. */
    showIntro: boolean;
    paused?: boolean;
    score: number; lines: LedgerLine[]; steps: LedgerStep[]; locked: boolean; cheated: boolean;
    playerName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R';
    onintro: () => void; onmeeting: () => void; onlock: () => void; onreturn: () => void;
  } = $props();

  let player = $state<Cell>({ ...ovalOfficeStart });
  let talking = $state<'president' | 'sutton' | null>(null);
  let reply = $state<string | null>(null);
  let ledgerOpen = $state(false);
  let law = $derived(stage === 'law' || stage === 'override-law');
  let talk = $derived(talking ? ovalRoomTalk[talking] : null);
  let face = $derived(talking === 'president' ? `president-disantis-${law ? 'pleased' : stage === 'vetoed' ? 'thoughtful' : 'neutral'}` : `sutton-disantis-${law ? 'excited' : stage === 'vetoed' ? 'neutral' : 'pleased'}`);
  const speak = (who: 'president' | 'sutton') => { reply = null; talking = who; };

  const points = $derived<Point[]>([
    { id: 'ledger', label: 'CAMPAIGN LEDGER', target: ovalOfficePlan.props.find((prop) => prop.id === 'ledger')!, run: () => ledgerOpen = true },
    { id: 'exit', label: 'RETURN TO THE WEST WING', target: ovalOfficeExit, run: onreturn, sign: { x: 600, y: 905 } }
  ]);
  const people = $derived<Person[]>([
    { id: 'president', name: 'President DiSantis', cell: ovalOfficeFamily.president.route[0], ...ovalOfficeFamily.president, mark: law ? undefined : '!', run: () => speak('president') },
    { id: 'sutton', name: 'Sutton DiSantis', cell: ovalOfficeFamily.sutton.route[0], ...ovalOfficeFamily.sutton, run: () => speak('sutton') }
  ]);
</script>

{#snippet details()}<OvalOfficeDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>THE WHITE HOUSE</p><h1>OVAL <span>OFFICE</span></h1><b>{law ? 'Look around, or open the Campaign Ledger' : 'Talk to the President when you are ready · Walk up and press E'}</b></header>
  <WalkMap label="Oval Office map" plan={ovalOfficePlan} {details} bind:player {points} {people} paused={paused || showIntro || talking !== null || ledgerOpen} {playerName} {playerPresentation} {playerSkinTone} {playerParty} />
</main>

{#if showIntro}
  <div class="modal-backdrop"><dialog class="oval-panel" open aria-label="Arriving at the Oval Office">
    <section class="oval-intro">
      <video autoplay muted playsinline controls onended={onintro} onerror={onintro} aria-label="Introduction to the Oval Office"><source src="/assets/video/intro-to-oval-office.mp4" type="video/mp4" />Your browser cannot play this introduction video.</video>
      <button class="text-button" onclick={onintro}>SKIP INTRODUCTION</button>
    </section>
  </dialog></div>
{/if}

{#if talk && talking}
  <div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-label={talk.speaker}>
    <Speaker {face} name={talk.speaker}><p class="eyebrow">{talk.speaker.toUpperCase()}</p><p class="line" aria-live="polite">{reply ?? talk.opening[stage]}</p></Speaker>
    <div class="topics">{#each talk.topics as topic (topic.label)}<button onclick={() => reply = topic.text}>{topic.label}</button>{/each}</div>
    {#if talking === 'president' && !law}<button class="primary" onclick={() => { talking = null; onmeeting(); }}>I’M READY FOR THE MEETING →</button>{/if}
    <button class="primary" class:later={talking === 'president' && !law} onclick={() => talking = null}>{talking === 'president' && !law ? 'NOT YET' : 'THANK YOU →'}</button>
  </dialog></div>
{/if}

{#if ledgerOpen}<CampaignLedger {score} {lines} {steps} signed={law} {locked} {cheated} onlock={() => { ledgerOpen = false; onlock(); }} onclose={() => ledgerOpen = false} />{/if}

<style>
  .line { margin: 8px 0 0; font: .78rem/1.7 'Chivo Mono', monospace; }
  .topics { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 18px 0 8px; }
  .topics button { padding: 10px; color: #f6e6bc; border: 3px solid #3a2a1e; background: #345e5b; font: 700 .66rem 'Pixelify Sans', sans-serif; cursor: pointer; }
  .topics button:hover, .topics button:focus-visible { color: #3a2a1e; background: #f0cd76; }
  .oval-intro button { min-height: 44px; color: #24485c; }
  .later { margin-top: 8px; opacity: .85; }
  @media (max-width: 600px) { .topics { grid-template-columns: 1fr; } }
</style>
