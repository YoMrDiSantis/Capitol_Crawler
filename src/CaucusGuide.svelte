<script lang="ts">
  import { partyGuides, type GuideId, type PartyId } from './party-guides';

  let { party, guideId, sprite, onclose }: { party: PartyId; guideId: GuideId; sprite: string; onclose: () => void } = $props();
  let guide = $derived(partyGuides[party][guideId]);
  const headings: Record<GuideId, string> = { history: 'PARTY HISTORY', positions: 'WHERE THE PARTY STANDS', cloakroom: 'ABOUT THE CLOAKROOM' };
  let topicId = $state<string | null>(null);
  let topic = $derived(guide.topics.find((entry) => entry.id === topicId));
  let dialog: HTMLDialogElement;

  $effect(() => dialog.focus());
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') onclose(); }} />

<div class="modal-backdrop">
  <dialog bind:this={dialog} class={`house-room-dialog caucus-guide party-${party}`} open tabindex="-1" aria-label={guide.name}>
    <button class="close" aria-label="Close" onclick={onclose}>×</button>
    <header><i aria-hidden="true" style={`background-image:url('${sprite}')`}></i><div><p>{guide.name}</p><h2>{topic?.label ?? headings[guideId]}</h2></div></header>
    <section class="room-dialogue" aria-live="polite">
      {#if topic}
        {#each topic.lines as line}<p>{line}</p>{/each}
        {#if topic.shared}<p class="caucus-shared"><b>WORKING TOGETHER</b>{topic.shared}</p>{/if}
      {:else}
        <p>{guide.greeting}</p>
      {/if}
    </section>
    <nav class="caucus-topics" aria-label="Topics">
      {#each guide.topics as entry}<button aria-pressed={entry.id === topicId} onclick={() => topicId = entry.id}>{entry.label}</button>{/each}
    </nav>
    {#if guideId === 'positions'}<p class="caucus-note">Not every member agrees with every part of a platform.</p>{/if}
    <button class="primary" onclick={onclose}>BACK TO THE ROOM →</button>
  </dialog>
</div>
