<script lang="ts">
  import Portrait from './Portrait.svelte';
  import { benReviewTopics } from './ben-review';

  let { playerName, nextStep, onclose }: { playerName: string; nextStep: string; onclose: () => void } = $props();
  let topicId = $state<string | null>(null);
  let topic = $derived(benReviewTopics.find((entry) => entry.id === topicId));
  let dialog: HTMLDialogElement;

  $effect(() => dialog.focus());
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') onclose(); }} />

<div class="modal-backdrop">
  <dialog bind:this={dialog} class="ben-tutorial ben-review" open tabindex="-1" aria-labelledby="ben-review-title">
    <header>
      <Portrait character="venello" name="Mr. Ben Venello" initials="BV" mood={topic ? 'thoughtful' : 'welcoming'} />
      <div><p>HOUSE MENTOR · MR. BEN VENELLO</p><h2 id="ben-review-title">{topic?.label ?? 'WELCOME BACK'}</h2></div>
    </header>
    <div class="tutorial-copy" aria-live="polite">
      {#if topic?.id === 'next'}<p>{nextStep}</p>
      {:else if topic}{#each topic.lines as line}<p>{line}</p>{/each}
      {:else}<p>Back already, Representative {playerName}? Good. The best members ask twice. What should we go over again?</p>{/if}
    </div>
    <nav class="caucus-topics" aria-label="Topics">
      {#each benReviewTopics as entry}<button aria-pressed={entry.id === topicId} onclick={() => topicId = entry.id}>{entry.label}</button>{/each}
    </nav>
    <footer><span>PICK A TOPIC</span><button class="primary" onclick={onclose}>THANKS, BEN →</button></footer>
  </dialog>
</div>
