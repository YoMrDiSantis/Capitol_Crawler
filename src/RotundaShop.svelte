<script module lang="ts">
  export type PowerUpId = 'coffee' | 'memo' | 'hearingAid' | 'superPac';
  export type Inventory = Record<PowerUpId, number>;
</script>

<script lang="ts">
  import { civicsQuestionById, civicsStudyNotes } from './civics-questions';
  import { questionsPerFreeMemo, shopPrices, shopQuestionIds } from './economy';

  const items: { id: Exclude<PowerUpId, 'superPac'>; name: string; description: string }[] = [
    { id: 'memo', name: 'Talking Points Memo', description: 'Stuck on a typed question in Congress? This turns it into four choices. On multiple choice, it crosses out wrong answers.' },
    { id: 'coffee', name: 'Cafeteria Coffee', description: 'Stops the clock for a while on a timed question.' },
    { id: 'hearingAid', name: 'Hearing Aid', description: 'Some members mumble. This fills in the missing words of their question.' }
  ];

  let { influence, inventory, ownedQuestionIds, questionsBought, onbuyquestion, onbuy, onclose }: {
    influence: number;
    inventory: Inventory;
    ownedQuestionIds: number[];
    /** How many Notebook questions came from this counter. */
    questionsBought: number;
    onbuyquestion: (questionId: number) => void;
    onbuy: (item: PowerUpId) => void;
    onclose: () => void;
  } = $props();

  let missing = $derived([...civicsQuestionById.keys()].filter((id) => !ownedQuestionIds.includes(id)));
  let shopStock = $derived(missing.filter((id) => shopQuestionIds.includes(id)));
  let available = $derived(shopStock.length ? shopStock : missing);
  let nextQuestionId = $derived(available.length ? available[Math.floor(Math.random() * available.length)] : undefined);
  let nextQuestion = $derived(nextQuestionId ? civicsQuestionById.get(nextQuestionId) : undefined);
  let boughtId = $state<number | null>(null);
  let bought = $derived(boughtId === null ? undefined : civicsQuestionById.get(boughtId));
  let untilMemo = $derived(questionsPerFreeMemo - questionsBought % questionsPerFreeMemo);

  function buyQuestion() {
    if (!nextQuestionId) return;
    const id = nextQuestionId;
    onbuyquestion(id);
    boughtId = id;
  }
</script>

<div class="modal-backdrop">
  <dialog class="shop-panel" open aria-labelledby="shop-title">
    <button class="close" aria-label="Close Rotunda Shop" onclick={onclose}>×</button>
    <p class="eyebrow">CAPITOL ROTUNDA</p>
    <h2 id="shop-title">PREP COUNTER</h2>
    <p class="shop-inf">AVAILABLE: <strong>{influence} INF</strong></p>
    {#if bought}
      <section class="answer-card" aria-live="polite"><small>ADDED TO YOUR NOTEBOOK · QUESTION {bought.id}</small><b>{bought.prompt}</b><p>{bought.dynamic ? 'This answer depends on who is in office now. Your Notebook has the details.' : bought.acceptedAnswers.slice(0, 3).join(' · ')}</p>{#if civicsStudyNotes[bought.id]}<span>{civicsStudyNotes[bought.id]}</span>{/if}</section>
    {/if}
    <article class="notebook-purchase">
      <div><h3>Notebook Question</h3><p>{nextQuestion ? `Question ${nextQuestion.id}: ${nextQuestion.prompt}` : 'Your Notebook is full. You have all 128!'}</p><span>NOTEBOOK: {ownedQuestionIds.length} / 128{nextQuestion ? ` · ${untilMemo} MORE FOR A FREE MEMO` : ''}</span></div>
      <button class="primary" disabled={!nextQuestionId || influence < shopPrices.question} onclick={buyQuestion}>{shopPrices.question} INF</button>
    </article>
    <div class="shop-items">
      {#each items as item}
        <article>
          <div><h3>{item.name}</h3><p>{item.description}</p><span>IN INVENTORY: {inventory[item.id]} / 3</span></div>
          <button class="primary" disabled={influence < shopPrices[item.id] || inventory[item.id] >= 3} onclick={() => onbuy(item.id)}>{shopPrices[item.id]} INF</button>
        </article>
      {/each}
    </div>
    <article class="notebook-purchase super-pac-purchase">
      <div><h3>Super PAC Injection</h3><p>Use one before Committee markup to secure a stronger hearing, or save one for Senate Overtime to clear five Rogue Senator Nodes. You may carry two.</p><span>IN INVENTORY: {inventory.superPac} / 2</span></div>
      <button class="primary" disabled={influence < shopPrices.superPac || inventory.superPac >= 2} onclick={() => onbuy('superPac')}>{shopPrices.superPac} INF</button>
    </article>
    <p class="source">Go ahead and spend it. Your final score counts the INF you earned, not the INF you saved.</p>
  </dialog>
</div>

<style>
  .answer-card { display: grid; gap: 6px; margin: 12px 0; padding: 12px 14px; border: 4px solid #3f7d5c; background: #fff6d8; font: .74rem/1.5 'Chivo Mono', monospace; }
  .answer-card small { color: #2f6348; font-weight: 800; letter-spacing: .06em; }
  .answer-card p { margin: 0; color: #2f6348; font: 700 1.05rem/1.3 'Pixelify Sans', sans-serif; }
</style>
