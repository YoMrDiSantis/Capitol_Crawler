<script lang="ts">
  let { cheated = false, easyPenalty = 0, playerScore, notebookEntries, correctAnswerPoints, notebookEntryPoints, ovalBonus, speedBonus, infBonus, onlock, onexplore }: { cheated?: boolean; easyPenalty?: number; playerScore: number; notebookEntries: number; correctAnswerPoints: number; notebookEntryPoints: number; ovalBonus: number; speedBonus: number; infBonus: number; onlock: () => void; onexplore: () => void } = $props();
</script>

<div class="modal-backdrop"><dialog class="celebration-panel" open aria-labelledby="celebration-title">
  <p class="eyebrow">THE CONNECTED CLASSROOMS ACT</p><h2 id="celebration-title">SIGNED<br /><span>INTO LAW!</span></h2>
  <div class="signing-scene"><img src="/assets/portraits/small/president-disantis-pleased.webp" alt="President DiSantis, pleased" /><div class="bill-stamp">✓<small>SIGNED</small></div><img src="/assets/portraits/small/sutton-disantis-excited.webp" alt="Sutton DiSantis, cheering" /></div>
  <p>President DiSantis signs the bill while Sutton cheers beside the desk. Your work has made the Connected Classrooms Act a fictional law in the game world.</p>
  {#if cheated}
  <div class="score-preview"><span>PROVISIONAL SCORE</span><strong>NONE</strong><span>CHEAT CODE USED</span></div>
  <p class="celebration-note">You opened the doors with a cheat code, so this campaign has no score.</p>
  <div class="celebration-actions"><button class="primary" onclick={onlock}>SEE MY CERTIFICATE</button><button class="primary secondary" onclick={onexplore}>CONTINUE EXPLORING</button></div>
  {:else}
  <div class="score-preview"><span>PROVISIONAL SCORE</span><strong>{playerScore}</strong><span>NOTEBOOK {notebookEntries} / 128</span></div>
  <p class="score-breakdown">Base Clear: 2,000 · Correct Answers: {correctAnswerPoints} · Notebook Entries: {notebookEntryPoints} · Full Notebook: {notebookEntries === 128 ? '2,000' : '0'} · Oval Accuracy: {ovalBonus} · Speed: {speedBonus} · INF Earned: {infBonus}{#if easyPenalty}&nbsp;· Easy Mode: −{easyPenalty}{/if}</p>
  <p class="celebration-note">Lock in your score now, or continue exploring to collect more Notebook entries and spend your INF. Spending never lowers your score. Your speed bonus is already fixed.</p>
  <div class="celebration-actions"><button class="primary" onclick={onlock}>LOCK IN SCORE</button><button class="primary secondary" onclick={onexplore}>CONTINUE EXPLORING</button></div>
  {/if}
</dialog></div>

<style>
  .signing-scene img { width: 112px; height: 112px; object-fit: cover; border: 4px solid #d5ad55; background: #b9d0d6; }
</style>
