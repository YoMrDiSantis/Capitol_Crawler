<script lang="ts">
  import ClippingArticle from './ClippingArticle.svelte';

  let { jurisdictionCode, onyes }: { jurisdictionCode: string; onyes: () => void } = $props();

  // Other bills could be offered here one day. Until then, “No” only explains itself.
  let triedNo = $state(false);
</script>

<div class="modal-backdrop"><dialog class="clipping" open aria-labelledby="clipping-title">
  <p class="kicker">A NEWSPAPER CLIPPING FROM HOME</p>
  <ClippingArticle {jurisdictionCode} />
  <section>
    <h3>Will you turn this into a bill?</h3>
    <div class="choice">
      <button class="primary" onclick={onyes}>YES, THIS IS MY BILL →</button>
      <button class="no" aria-disabled="true" aria-describedby="no-note" onclick={() => triedNo = true}>NO</button>
    </div>
    <p id="no-note" aria-live="polite">{triedNo ? 'There are no other clippings on the Bill Scroll yet. Your neighbors are counting on you for this one.' : '“No” is not open yet.'}</p>
  </section>
</dialog></div>

<style>
  .clipping { width: min(720px, 100%); max-height: 96vh; overflow: auto; padding: 20px 24px; color: #292015; background: #6a4930; border: 5px solid #11192b; outline: 3px solid #d5ad55; box-shadow: 14px 14px 0 rgba(0, 0, 0, .45); }
  .kicker { margin: 0 0 10px; color: #f8e8b8; font: 700 .72rem 'Chivo Mono', monospace; letter-spacing: .1em; text-align: center; }
  section { padding-top: 14px; text-align: center; color: #f8e8b8; }
  h3 { margin: 0 0 10px; font: 700 1.3rem 'Pixelify Sans', sans-serif; }
  .choice { display: flex; justify-content: center; gap: 12px; }
  .choice button { margin: 0; }
  .no { padding: 10px 26px; color: #d8cbb6; font: 700 .8rem 'Chivo Mono', monospace; background: #4a3524; border: 3px dashed #a08a6a; cursor: not-allowed; }
  section p { min-height: 1.4em; margin: 10px 0 0; font-size: .8rem; }
  @media (max-width: 600px) { .clipping { padding: 14px; } }
</style>
