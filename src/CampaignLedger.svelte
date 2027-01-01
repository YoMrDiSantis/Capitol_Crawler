<script module lang="ts">
  export type LedgerStep = { label: string; note: string; done: boolean };
  export type LedgerLine = { label: string; points: number; note: string };
</script>

<script lang="ts">
  let { score, lines, steps, signed, locked, cheated, onlock, onclose }: {
    score: number; lines: LedgerLine[]; steps: LedgerStep[];
    /** True once the bill is law, which is when a score can be locked in. */
    signed: boolean; locked: boolean; cheated: boolean; onlock: () => void; onclose: () => void;
  } = $props();
  let confirming = $state(false);
  let done = $derived(steps.filter((step) => step.done).length);
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') onclose(); }} />
<div class="modal-backdrop"><dialog class="ledger" open aria-labelledby="ledger-title">
  <button class="close" aria-label="Close the Campaign Ledger" onclick={onclose}>×</button>
  <header><p class="eyebrow">A RECORD OF YOUR CAMPAIGN</p><h2 id="ledger-title">THE CAMPAIGN LEDGER</h2></header>
  <div class="pages">
    <section aria-label="Score">
      <p class="eyebrow">{locked ? 'FINAL SCORE' : 'SCORE SO FAR'}</p>
      {#if cheated}
        <strong class="total">NONE</strong><p>You opened the doors with a cheat code, so this campaign has no score.</p>
      {:else}
        <strong class="total">{score.toLocaleString('en-US')}</strong>
        {#if locked}<p>This score is locked in. Nothing you do now will change it.</p>{:else}
          <dl>{#each lines as line (line.label)}<div class:none={line.points === 0}><dt>{line.label}<small>{line.note}</small></dt><dd>{line.points < 0 ? '−' : '+'}{Math.abs(line.points).toLocaleString('en-US')}</dd></div>{/each}</dl>
        {/if}
      {/if}
    </section>
    <section aria-label="Progress">
      <p class="eyebrow">PROGRESS · {done} OF {steps.length}</p>
      <ol>{#each steps as step (step.label)}<li class:done={step.done}><i aria-hidden="true">{step.done ? '✓' : ''}</i><span><b>{step.label}</b><small>{step.note}</small></span><span class="unseen">{step.done ? 'Done' : 'Not done yet'}</span></li>{/each}</ol>
    </section>
  </div>
  {#if confirming}
    <div class="confirm" role="alert" {@attach (node) => node.scrollIntoView({ block: 'nearest' })}><p>Lock in your final score now? It cannot change after this.</p><div><button class="primary" onclick={onlock}>YES, LOCK IT IN</button><button class="primary secondary" onclick={() => confirming = false}>KEEP EXPLORING</button></div></div>
  {:else}
    <footer>{#if signed && !locked}<button class="primary" onclick={() => confirming = true}>{cheated ? 'FINISH CAMPAIGN' : 'LOCK IN SCORE'}</button>{/if}<button class="primary" class:secondary={signed && !locked} onclick={onclose}>CLOSE THE LEDGER</button></footer>
  {/if}
</dialog></div>

<style>
  .unseen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .ledger { position: relative; width: min(860px, 100%); max-height: 92vh; overflow: auto; padding: 24px; color: #2c2118; border: 8px solid #6b2024; outline: 3px solid #d5ad55; background: #f7ecca; box-shadow: 14px 14px 0 rgba(0, 0, 0, .4); }
  header { padding-right: 44px; }
  h2 { margin: 4px 0 16px; font: 700 clamp(1.5rem, 4vw, 2.1rem)/1 'Pixelify Sans', sans-serif; }
  .pages { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .pages section + section { padding-left: 28px; border-left: 3px double #b89a5d; }
  section p:not(.eyebrow) { font: .8rem/1.6 'Chivo Mono', monospace; }
  .total { display: block; margin: 4px 0 10px; color: #1f5f57; font: 700 3rem/1 'Pixelify Sans', sans-serif; }
  dl, ol { margin: 0; padding: 0; list-style: none; }
  dl div { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 7px 0; border-top: 1px solid #d9c794; }
  dt, li b { font: 700 .95rem/1.2 'Pixelify Sans', sans-serif; }
  small { display: block; margin-top: 2px; color: #64543a; font: .7rem/1.4 'Chivo Mono', monospace; }
  dd { margin: 0; color: #1f5f57; font: 700 1rem/1 'Chivo Mono', monospace; font-variant-numeric: tabular-nums; }
  .none dd { color: #7c6c4e; }
  li { display: flex; gap: 11px; padding: 8px 0; border-top: 1px solid #d9c794; }
  li i { flex: none; display: grid; place-items: center; width: 24px; height: 24px; color: #fff; border: 3px solid #6b5a38; background: #fffaec; font: 800 .8rem/1 'Chivo Mono', monospace; }
  li.done i { border-color: #1f5f57; background: #1f5f57; }
  footer, .confirm div { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
  .confirm { margin-top: 18px; padding: 14px; border: 3px solid #6b2024; background: #fffaec; }
  .confirm p { margin: 0; font: 700 .85rem/1.5 'Chivo Mono', monospace; }
  .ledger .secondary { color: #2c2118; border-color: #6b2024; background: #fffaec; }
  @media (max-width: 680px) { .pages { grid-template-columns: 1fr; } .pages section + section { padding: 16px 0 0; border: 0; border-top: 3px double #b89a5d; } .ledger { padding: 16px; } }
</style>
