<script lang="ts">
  import Speaker from './Speaker.svelte';
  // Shown when the bill can no longer reach the votes it needs. This is what unlocks Easy Mode.
  let { chamber, votes, needed, onretry }: { chamber: 'House' | 'Senate'; votes: number; needed: number; onretry: (easy: boolean) => void } = $props();
</script>

<div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-labelledby="loss-title">
  <Speaker face="ben-venello-concerned" name="Mr. Ben Venello">
  <p class="eyebrow">MR. BEN VENELLO</p>
  <h2 id="loss-title">YOUR BILL FELL SHORT</h2>
  <p>“That one hurts. You won {votes} votes in the {chamber}, and there are not enough members left to reach {needed}.”</p>
  </Speaker>
  <p>“Here is something they do not put on the postcards: most bills never become law. Good lawmakers learn from it and bring the idea back. So let us bring it back.”</p>
  <p><b>You keep your name and everything in your Notebook.</b></p>
  <div class="choice"><button class="primary" onclick={() => onretry(true)}>TRY EASY MODE →</button><span>Every question is multiple choice, and you get more time. Members never stop meeting with you.</span></div>
  <div class="choice"><button class="primary secondary" onclick={() => onretry(false)}>TRY REGULAR AGAIN →</button><span>The same rules as before. You already know more than last time.</span></div>
</dialog></div>

<style>
  .choice { display: grid; grid-template-columns: 220px 1fr; gap: 14px; align-items: center; margin-top: 12px; font: .74rem/1.5 'Chivo Mono', monospace; }
  .choice button { margin: 0; }
  .choice .secondary { color: #f6e6bc; background: #345e5b; }
  @media (max-width: 560px) { .choice { grid-template-columns: 1fr; gap: 4px; } }
</style>
