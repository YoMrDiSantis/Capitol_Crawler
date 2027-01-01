<script lang="ts">
  import Speaker from './Speaker.svelte';
  import { isCorrectCivicsAnswer } from './civics-validation';
  import { displayChoice, questionChoices } from './game';
  import type { CivicsQuestion } from './civics-questions';

  let { questions, easy, oncomplete }: { questions: CivicsQuestion[]; easy: boolean; oncomplete: (passed: boolean, correct: number) => void } = $props();
  let index = $state(0);
  let correct = $state(0);
  let answered = $state(false);
  let result = $state(false);
  let question = $derived(questions[index]);
  // The two senators leading the filibuster take turns holding the floor.
  let holder = $derived(index % 2 === 0 ? { face: 'augustus-kane-commanding', name: 'Sen. Augustus Kane' } : { face: 'lucia-marchetti-intense', name: 'Sen. Lucia Marchetti' });

  function answer(value: string) {
    if (answered) return;
    answered = true;
    result = isCorrectCivicsAnswer(question, value);
    if (result) correct += 1;
  }

  function next() {
    if (index === questions.length - 1) { oncomplete(correct >= 3, correct); return; }
    index += 1;
    answered = false;
    result = false;
  }
</script>

<div class="modal-backdrop">
  <dialog class="filibuster-panel" open aria-labelledby="filibuster-title">
    <header><p>SENATE ROSTRUM · FILIBUSTER GAUNTLET</p><h2 id="filibuster-title">CLOTURE VOTE</h2></header>
    <section class="filibuster-copy">
      <Speaker face={holder.face} name={holder.name}>
        <p class="eyebrow">QUESTION {index + 1} OF 5 · {correct} CORRECT</p>
        <p class="floor-holder">{holder.name.toUpperCase()} HAS THE FLOOR</p>
        <h3>{question.prompt}</h3>
      </Speaker>
      {#if !answered}
        <div class="choices">
          {#each questionChoices(question, easy ? 3 : 4) as choice}<button onclick={() => answer(displayChoice(question, choice))}>{displayChoice(question, choice)}</button>{/each}
        </div>
      {:else}
        <div class:wrong={!result} class="feedback"><span class="feedback-icon">{result ? '✓' : '×'}</span><h3>{result ? 'POINT OF ORDER' : 'NOT QUITE'}</h3><p>{result ? 'Correct. The chamber keeps moving.' : `One accepted answer is “${question.acceptedAnswers[0]}.”`}</p></div>
        <button class="primary" onclick={next}>{index === 4 ? 'RESOLVE FILIBUSTER' : 'NEXT QUESTION'} →</button>
      {/if}
    </section>
  </dialog>
</div>

<style>
  .floor-holder { margin: 4px 0 8px; font: 700 .72rem 'Chivo Mono', monospace; letter-spacing: .06em; }
</style>
