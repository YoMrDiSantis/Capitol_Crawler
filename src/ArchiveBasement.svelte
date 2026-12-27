<script lang="ts">
  import ArchiveDetails from './ArchiveDetails.svelte';
  import WalkMap from './WalkMap.svelte';
  import type { Cell, Plan, Point } from './floor-plan';
  import { archivePlan, archiveStart } from './senate-map';

  let { recovered, paused = false, playerName, playerPresentation, playerSkinTone, playerParty, onrecover, onreturn }: { recovered: boolean; paused?: boolean; playerName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R'; onrecover: () => void; onreturn: () => void } = $props();
  let player = $state<Cell>({ ...archiveStart });
  // The stand is empty once the briefing is taken.
  const plan = $derived<Plan>(recovered ? { ...archivePlan, props: archivePlan.props.map((prop) => prop.id === 'briefing' ? { ...prop, art: '/assets/senate/stand.svg' } : prop) } : archivePlan);
  const briefing = archivePlan.props.find((prop) => prop.id === 'briefing')!;
  const points = $derived<Point[]>([
    { id: 'exit', label: 'STAIRS TO THE SENATE', target: { col: 2, row: 4 }, run: onreturn },
    ...(recovered ? [] : [{ id: 'briefing', label: 'ECONOMIC IMPACT BRIEFING', target: briefing, run: onrecover }])
  ]);
</script>

{#snippet details()}<ArchiveDetails />{/snippet}

<main class="rotunda-play-map illustrated-rotunda">
  <header><p>SENATE BASEMENT</p><h1>THE <span>ARCHIVES</span></h1><b>{recovered ? 'Briefing found · Take the stairs back to the Senate' : 'Find the Economic Impact Briefing'}</b></header>
  <WalkMap label="Senate Archives map" {plan} {details} bind:player {points} {paused} {playerName} {playerPresentation} {playerSkinTone} {playerParty} />
</main>
