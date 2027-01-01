<script lang="ts">
  import { displayChoice, questionChoices } from './game';
  import type { CivicsQuestion } from './civics-questions';

  // A rogue senator in the Subway. A miss shows the answer, and the player may come back.
  let { nodeId, question, easy, memos, onmemo, onanswer, onclose }: {
    nodeId: number; question: CivicsQuestion; easy: boolean; memos: number;
    onmemo: () => boolean; onanswer: (answer: string) => boolean; onclose: () => void;
  } = $props();
  let answer = $state('');
  let memoUsed = $state(false);
  let result = $state<boolean | null>(null);
  let choiceCount = $derived(easy ? 3 : memoUsed ? 4 : 0);
</script>

<div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-labelledby="rogue-title">
  <button class="close" aria-label="Leave this senator" onclick={onclose}>×</button>
  <p class="eyebrow">ROGUE SENATOR {nodeId} · USCIS QUESTION {question.id}</p>
  {#if result === null}
    <h2 id="rogue-title">{question.prompt}</h2>
    {#if choiceCount}
      <div class="choices">{#each questionChoices(question, choiceCount) as choice}<button onclick={() => result = onanswer(displayChoice(question, choice))}>{displayChoice(question, choice)}</button>{/each}</div>
    {:else}
      {#if memos > 0}<button class="item-use" onclick={() => memoUsed = onmemo()}>USE TALKING POINTS MEMO · {memos}</button>{/if}
      <form onsubmit={(event) => { event.preventDefault(); if (answer.trim()) result = onanswer(answer); }}>
        <label for="rogue-answer">Type your answer</label>
        <input id="rogue-answer" bind:value={answer} autocomplete="off" placeholder="Your answer..." />
        <button class="primary" type="submit" disabled={!answer.trim()}>SUBMIT ANSWER</button>
      </form>
    {/if}
  {:else}
    <h2 id="rogue-title">{result ? 'THEY ARE WITH YOU' : 'NOT CONVINCED YET'}</h2>
    <p>{result ? '+1 Senate vote · +40 INF' : `One accepted answer is “${question.acceptedAnswers[0]}.” Come back and try again whenever you are ready.`}</p>
    <button class="primary" onclick={onclose}>BACK TO THE SUBWAY →</button>
  {/if}
</dialog></div>
