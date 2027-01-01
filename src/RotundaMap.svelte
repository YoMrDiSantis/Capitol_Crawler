<script lang="ts">
  import { onMount } from 'svelte';
  import NewspaperClipping from './NewspaperClipping.svelte';
  import RotundaDetails from './RotundaDetails.svelte';
  import WalkMap from './WalkMap.svelte';
  import { facingFor, type Cell, type Person, type Point } from './floor-plan';
  import { benHome, rotundaDoors, rotundaPlan, rotundaStart, rotundaWalkers } from './rotunda-map';

  let { paused = false, housePassed, tutorialComplete, billChosen, jurisdictionCode, playerName, playerPresentation, playerSkinTone, playerParty, onhouse, onsenate, onshop, onbill, onnotebook, onguide, onprofile, ondc, ondiscover, onben, onchoosebill }: { paused?: boolean; housePassed: boolean; tutorialComplete: boolean; billChosen: boolean; jurisdictionCode: string; playerName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R'; onhouse: () => void; onsenate: () => void; onshop: () => void; onbill: () => void; onnotebook: () => void; onguide: () => void; onprofile: () => void; ondc: () => void; ondiscover: () => void; onben: () => void; onchoosebill: () => void } = $props();

  let player = $state<Cell>({ ...rotundaStart });
  let stepsTaken = 0;
  let introStage = $state<'none' | 'house-doors' | 'approaching' | 'ready' | 'departing' | 'whoosh' | 'clipping'>('none');
  let benWalk = $state.raw<Cell[]>([benHome]);
  let benStep = $state(0);
  let benTimer = 0;
  let notice = $state<'exhibit' | 'visitor' | null>(null);
  const prop = (id: string) => rotundaPlan.props.find((item) => item.id === id)!;
  const points = $derived<Point[]>([
    { id: 'house', label: 'HOUSE FLOOR', target: rotundaDoors.house, run: onhouse },
    { id: 'senate', label: housePassed ? 'SENATE DOORS' : 'SENATE LOCKED', target: rotundaDoors.senate, run: onsenate, locked: !housePassed, lockedNote: '218 VOTES REQUIRED', lockedPrompt: '218 HOUSE VOTES REQUIRED' },
    { id: 'shop', label: 'ROTUNDA SHOP', target: prop('shop'), run: onshop },
    { id: 'bill', label: 'BILL SCROLL', target: prop('bill'), run: onbill },
    { id: 'guide', label: 'VOCABULARY GUIDE', target: prop('guide'), run: onguide },
    { id: 'dc', label: 'D.C. ENTRANCE', target: rotundaDoors.dc, run: ondc, sign: { x: 1000, y: 1512 } },
    { id: 'exhibit', label: 'CIVICS EXHIBIT', target: prop('exhibit'), run: () => { ondiscover(); notice = 'exhibit'; } },
    { id: 'visitor', label: 'VISITOR INFO', target: prop('visitor'), run: () => notice = 'visitor' }
  ]);
  const stations = $derived(points.filter((point) => !['exhibit', 'visitor'].includes(point.id)));
  // After the first meeting, Ben waits beside the House doors for players who want a reminder.
  let benCell = $derived(introStage === 'none' ? benHome : benWalk[benStep]);
  const people = $derived<Person[]>(introStage === 'none' && !tutorialComplete ? [] : [{
    id: 'ben', name: 'Mr. Ben Venello', sprite: 'ben-venello', cell: benCell, run: onben,
    facing: introStage === 'ready' ? facingFor(benCell, player) : introStage !== 'none' && benWalk[benStep + 1] ? facingFor(benCell, benWalk[benStep + 1]) : 0,
    walking: introStage === 'approaching' || introStage === 'departing',
    disabled: introStage !== 'none' && introStage !== 'ready'
  }]);

  function walkBen(path: Cell[], stage: 'approaching' | 'departing', next: 'ready' | 'none') {
    benWalk = path;
    benStep = 0;
    introStage = stage;
    window.clearInterval(benTimer);
    benTimer = window.setInterval(() => {
      if (benStep < path.length - 1) benStep += 1;
      else {
        window.clearInterval(benTimer);
        introStage = next;
        if (next === 'none' && !billChosen) whooshToBill();
      }
    }, stage === 'departing' ? 90 : 150);
  }
  // Once Ben leaves, the game takes the controls and sweeps the player to the Bill Scroll.
  function whooshToBill() {
    introStage = 'whoosh';
    const { left, bottom } = prop('bill').solid!;
    const beside = [{ col: left, row: bottom + 1 }, { col: left - 1, row: bottom }, { col: left + 1, row: bottom }].find((cell) => rotundaPlan.isOpen(cell.col, cell.row));
    const path = beside ? rotundaPlan.path(player, beside) : [];
    let step = 0;
    window.clearInterval(benTimer);
    benTimer = window.setInterval(() => {
      if (step < path.length) player = path[step++];
      else { window.clearInterval(benTimer); introStage = 'clipping'; }
    }, 60);
  }
  function countStep() {
    stepsTaken += 1;
    if (tutorialComplete || introStage !== 'none' || stepsTaken < 5) return;
    introStage = 'house-doors';
    // Ben stops one tile short of the player.
    benTimer = window.setTimeout(() => walkBen([benHome, ...rotundaPlan.path(benHome, player).slice(0, -1)], 'approaching', 'ready'), 850);
  }
  $effect(() => {
    if (tutorialComplete && introStage === 'ready') walkBen([benCell, ...rotundaPlan.path(benCell, benHome)], 'departing', 'none');
  });
  onMount(() => {
    if (tutorialComplete && !billChosen) whooshToBill();
    return () => window.clearInterval(benTimer);
  });
</script>

{#snippet details()}<RotundaDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>CAPITOL ROTUNDA</p><h1>THE <span>ROTUNDA</span></h1><b>Walk to a place and press E</b></header>
  <WalkMap label="Capitol Rotunda map" plan={rotundaPlan} {details} walkers={rotundaWalkers} bind:player points={introStage === 'none' ? points : []} {people} {playerName} {playerPresentation} {playerSkinTone} {playerParty}
    paused={paused || notice !== null} canWalk={introStage === 'none'} focus={introStage === 'house-doors' || introStage === 'approaching' ? benCell : undefined} onstep={countStep} />
  <p class="rotunda-asset-note">Character and interior art: Modern Interiors by LimeZu.</p>
  <div class="rotunda-station-list"><button disabled={introStage !== 'none'} onclick={onnotebook}>NOTEBOOK</button><button disabled={introStage !== 'none'} onclick={onprofile}>PROFILE</button>{#each stations as s}<button class:locked={s.locked} disabled={s.locked || introStage !== 'none'} onclick={() => !s.locked && s.run()}>{s.label}{#if s.locked}<span>218 VOTES REQUIRED</span>{/if}</button>{/each}</div>
  {#if introStage === 'whoosh'}<div class="whoosh" aria-hidden="true"><b>WHOOSH!</b></div>{/if}
  {#if introStage === 'clipping'}<NewspaperClipping {jurisdictionCode} onyes={() => { introStage = 'none'; onchoosebill(); }} />{/if}
  {#if notice}
    <div class="modal-backdrop"><dialog class="rotunda-notice" open aria-labelledby="rotunda-notice-title">
      <button class="close" aria-label="Close" onclick={() => notice = null}>×</button>
      {#if notice === 'exhibit'}
        <p class="eyebrow">ROTUNDA CIVICS EXHIBIT</p><h2 id="rotunda-notice-title">YOUR NOTEBOOK GREW</h2>
        <p>A curator's study card has been added to your Notebook. Throughout the Capitol and D.C., look for documents, displays, and conversations like this one to build your study collection.</p>
        <a href="https://www.uscis.gov/citizenship/find-study-materials-and-resources/study-for-the-test" target="_blank" rel="noreferrer">OPEN THE OFFICIAL USCIS STUDY MATERIALS ↗</a>
      {:else}
        <p class="eyebrow">VISITOR INFORMATION</p><h2 id="rotunda-notice-title">WELCOME TO THE CAPITOL</h2>
        <p>Explore the Rotunda for study tools, your Living Bill Scroll, and routes to the House, Senate, and D.C. Follow the plaques at each archway to continue your legislative journey.</p>
        <p class="rotunda-tip">Tip: use the Notebook between conversations to review questions and accepted answers.</p>
      {/if}
      <button class="primary" onclick={() => notice = null}>RETURN TO ROTUNDA</button>
    </dialog></div>
  {/if}
</main>

<style>
  .whoosh { position: fixed; inset: 0; z-index: 50; display: grid; place-items: start center; padding-top: 24vh; pointer-events: none; background: repeating-linear-gradient(0deg, transparent 0 34px, rgba(255, 250, 225, .32) 34px 37px, transparent 37px 71px); animation: rush .22s linear infinite; }
  .whoosh b { color: #f8e8b8; font: 700 3.4rem 'Pixelify Sans', sans-serif; text-shadow: 4px 4px 0 #38291d; }
  @keyframes rush { to { background-position-y: 71px; } }
  @media (prefers-reduced-motion: reduce) { .whoosh { background: none; animation: none; } }
</style>
