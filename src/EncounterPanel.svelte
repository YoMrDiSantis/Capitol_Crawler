<script lang="ts">
  import { onDestroy } from 'svelte';
  import { isCorrectCivicsAnswer } from './civics-validation';
  import { displayChoice, questionChoices, senateEncounters, type Encounter } from './game';
  import { civicsConfirmation, civicsStudyNotes, type CivicsQuestion } from './civics-questions';
  import { congressTalks } from './congress-talks';
  import { answerReward } from './economy';
  import { officeholderDataLastVerified } from './officeholders';
  import type { Inventory, PowerUpId } from './RotundaShop.svelte';
  import { dialogueFor } from './npc-dialogue';
  import Portrait from './Portrait.svelte';

  let { encounter, question, attempt, inventory, onuseitem, playerName, easy = false, relaxed = false, keepsMeeting = false, resolveDynamicAnswer, dynamicAnswer = null, paused = false, onskipdynamic, oncomplete, onclose }: {
    encounter: Encounter;
    question: CivicsQuestion;
    attempt: number;
    inventory: Inventory;
    onuseitem: (item: PowerUpId) => boolean;
    playerName: string;
    /** Easy Mode: three choices and a longer clock. */
    easy?: boolean;
    /** After-hours meetings in D.C. have no clock. */
    relaxed?: boolean;
    /** This member will take another meeting no matter how many answers were missed. */
    keepsMeeting?: boolean;
    resolveDynamicAnswer: (question: CivicsQuestion, answer: string) => boolean | undefined;
    /** The resolved current answer for a dynamic question. Its stored answer is proctor boilerplate. */
    dynamicAnswer?: string | null;
    /** Holds the clock while a modal is open over the question, such as the district lookup. */
    paused?: boolean;
    onskipdynamic: () => void;
    oncomplete: (correct: boolean) => void;
    onclose: () => void;
  } = $props();

  let stage = $state<'greeting' | 'talk' | 'question' | 'feedback'>('greeting');
  let topicIndex = $state<number | null>(null);
  let asked = $state<number[]>([]);
  let answer = $state('');
  let correct = $state(false);
  let memoUsed = $state(false);
  let hearingAidUsed = $state(false);
  let secondsRemaining = $state(30);
  let coffeePaused = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  let coffeeTimer: ReturnType<typeof setTimeout> | undefined;

  let dialogue = $derived(dialogueFor(encounter.id));
  let talk = $derived(congressTalks[encounter.id]);
  let topics = $derived([...(talk?.topics ?? []), { ask: 'What did you do before Congress?', tell: dialogue.background }]);
  let isSenator = $derived(senateEncounters.some((senator) => senator.id === encounter.id));
  let typed = $derived(encounter.mode === 'short' || encounter.mode === 'mumbled');
  let reward = $derived(answerReward[encounter.mode]);
  let choiceCount = $derived(easy ? 3 : typed ? (memoUsed ? 4 : 0) : encounter.mode === 'matrix' ? 12 : Math.abs(50 - encounter.polarization) <= 5 ? 3 : 4);
  let choices = $derived.by(() => {
    const all = choiceCount ? questionChoices(question, choiceCount) : [];
    if (!memoUsed || typed) return all;
    // On multiple choice a memo crosses out wrong answers: down to two, or six of the big grid.
    const wrong = all.filter((choice) => !question.acceptedAnswers.includes(choice));
    const removed = wrong.slice(0, Math.max(0, all.length - (all.length > 6 ? 6 : 2)));
    return all.filter((choice) => !removed.includes(choice));
  });
  // A current-officeholder question has no list of choices to offer, so a memo cannot help with it.
  let canUseMemo = $derived(inventory.memo > 0 && !memoUsed && !question.dynamic);
  let displayedPrompt = $derived(encounter.mode === 'mumbled' && !hearingAidUsed
    ? question.prompt.split(/(\s+)/).map((part, index) => index % 3 === 0 && part.trim().length > 3 ? '...' : part).join('')
    : question.prompt);

  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = undefined;
  }

  function startQuestion() {
    stage = 'question';
    stopTimer();
    if (relaxed) return;
    secondsRemaining = easy ? 90 : typed ? 60 : 30;
    timer = setInterval(() => {
      if (coffeePaused || paused) return;
      secondsRemaining -= 1;
      if (secondsRemaining <= 0) { stopTimer(); correct = false; stage = 'feedback'; }
    }, 1000);
  }

  function ask(index: number) {
    topicIndex = index;
    if (!asked.includes(index)) asked = [...asked, index];
  }

  function submit(value = answer) {
    if (!value.trim()) return;
    stopTimer();
    correct = isCorrectCivicsAnswer(question, value, typed && !memoUsed ? 2 : 0, resolveDynamicAnswer);
    stage = 'feedback';
  }

  function finish() {
    stopTimer();
    (document.activeElement as HTMLElement | null)?.blur();
    oncomplete(correct);
  }

  function useItem(item: PowerUpId) {
    if (!onuseitem(item)) return;
    if (item === 'memo') memoUsed = true;
    if (item === 'hearingAid') hearingAidUsed = true;
    if (item === 'coffee') {
      coffeePaused = true;
      if (coffeeTimer) clearTimeout(coffeeTimer);
      coffeeTimer = setTimeout(() => { coffeePaused = false; }, 30000);
    }
  }

  onDestroy(() => {
    stopTimer();
    if (coffeeTimer) clearTimeout(coffeeTimer);
  });
</script>

<div class="modal-backdrop" role="presentation">
  <dialog class="dialog-panel" open aria-labelledby="speaker">
    <header class="speaker">
      <Portrait character="npc" name={encounter.name} initials={encounter.portrait} mood={stage === 'feedback' ? correct ? 'pleased' : 'concerned' : stage === 'greeting' ? 'thoughtful' : 'neutral'} />
      <div>
        <p>{encounter.affiliation}{talk ? ` · ${talk.job.toUpperCase()}` : ''}</p>
        <h2 id="speaker">{isSenator ? 'SEN.' : 'REP.'} {encounter.name.toUpperCase()}</h2>
        <span>{encounter.votes} votes at stake</span>
      </div>
      <button class="close" aria-label="Leave conversation" onclick={() => { (document.activeElement as HTMLElement | null)?.blur(); onclose(); }}>×</button>
    </header>

    {#if stage === 'greeting'}
      <div class="dialog-copy conversation-copy"><div>
        <p class="speaker-line"><b>{encounter.name}:</b> {isSenator ? `Welcome to the Senate, Representative ${playerName}.` : `Representative ${playerName}.`} {encounter.greeting}</p>
        <p class="player-line"><b>YOU:</b> I am here to build support for the Connected Classrooms Act.</p>
      </div></div>
      <div class="dialog-actions"><button class="primary" onclick={() => stage = 'talk'}>ASK ABOUT THEIR JOB →</button><button class="text-button" onclick={startQuestion}>SKIP TO THEIR QUESTION</button></div>
    {:else if stage === 'talk'}
      <div class="dialog-copy conversation-copy"><div aria-live="polite">
        {#if topicIndex === null}
          <p class="speaker-line"><b>{encounter.name}:</b> {talk?.welcome}</p>
        {:else}
          <p class="player-line"><b>YOU:</b> {topics[topicIndex].ask}</p>
          <p class="speaker-line"><b>{encounter.name}:</b> {topics[topicIndex].tell}</p>
        {/if}
      </div></div>
      <div class="job-topics">{#each topics as topic, index (topic.ask)}<button class:heard={asked.includes(index)} aria-pressed={topicIndex === index} onclick={() => ask(index)}>{asked.includes(index) ? '✓ ' : ''}{topic.ask}</button>{/each}</div>
      <button class="primary" onclick={startQuestion}>I’M READY FOR YOUR QUESTION →</button>
    {:else if stage === 'question'}
      <div class="question-heading">
        <span>USCIS CIVICS · QUESTION {question.id} · ATTEMPT {attempt}</span>
        <strong>{choiceCount ? `${choices.length}-CHOICE` : encounter.mode === 'mumbled' ? 'MUMBLED RESPONSE' : 'OPEN RESPONSE'} · {relaxed ? 'NO CLOCK' : paused ? 'DISTRICT LOOKUP' : coffeePaused ? 'COFFEE BREAK' : `${secondsRemaining}s`}</strong>
      </div>
      <h3 class:mumbled-prompt={displayedPrompt !== question.prompt}>{displayedPrompt}</h3>
      {#if question.dynamic}<p class="hint"><strong>Current-official answer tip:</strong> A last name is usually enough. Include a first name only if more than one relevant official shares that last name. Last verified: {officeholderDataLastVerified}.</p>{/if}
      {#if question.id === 29}<button class="item-use" onclick={onskipdynamic}>NARROW TO MY DISTRICT, OR SKIP THIS QUESTION</button>{/if}
      {#if canUseMemo}<button class="item-use" onclick={() => useItem('memo')}>USE TALKING POINTS MEMO · {inventory.memo}</button>{/if}
      {#if inventory.hearingAid > 0 && displayedPrompt !== question.prompt}<button class="item-use" onclick={() => useItem('hearingAid')}>USE HEARING AID · {inventory.hearingAid}</button>{/if}
      {#if inventory.coffee > 0 && !coffeePaused && !relaxed}<button class="item-use" onclick={() => useItem('coffee')}>USE CAFETERIA COFFEE · {inventory.coffee}</button>{/if}

      {#if choiceCount}
        <div class:matrix={choiceCount === 12} class="choices">
          {#each choices as choice}<button onclick={() => submit(displayChoice(question, choice))}>{displayChoice(question, choice)}</button>{/each}
        </div>
      {:else}
        <form onsubmit={(event) => { event.preventDefault(); submit(); }}>
          <label for="answer">Type your answer</label>
          <input id="answer" bind:value={answer} autocomplete="off" placeholder="Your answer..." />
          <button class="primary" type="submit" disabled={!answer.trim()}>SUBMIT ANSWER</button>
        </form>
      {/if}
    {:else}
      <div class:wrong={!correct} class="feedback">
        <span class="feedback-icon">{correct ? '✓' : '×'}</span>
        <h3>{correct ? 'SUPPORT SECURED' : 'NOT QUITE'}</h3>
        <p>{correct ? `${civicsConfirmation(question, dynamicAnswer ?? undefined)} ${dialogue.success}` : `One accepted answer is “${dynamicAnswer ?? question.acceptedAnswers[0]}.” ${attempt === 1 || keepsMeeting ? dialogue.firstMiss : dialogue.locked}`}</p>
        {#if !correct && civicsStudyNotes[question.id]}<p class="study-explanation"><strong>Study note:</strong> {civicsStudyNotes[question.id]}</p>{/if}
        {#if correct}<strong>+{encounter.votes} VOTES · +{reward} INF</strong>{/if}
      </div>
      <button class="primary" onclick={finish}>{correct ? 'RETURN TO THE FLOOR' : 'REVIEW & RETURN'}</button>
    {/if}
  </dialog>
</div>

<style>
  .job-topics { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 6px 26px 14px; }
  .job-topics button { padding: 10px; text-align: left; color: #f6e6bc; border: 3px solid #17233a; background: #345e5b; font: 700 .74rem 'Pixelify Sans', sans-serif; cursor: pointer; }
  .job-topics button.heard { color: #17233a; background: #cfe0c4; }
  .job-topics button[aria-pressed='true'], .job-topics button:hover, .job-topics button:focus-visible { color: #17233a; background: #f1ca69; }
  @media (max-width: 600px) { .job-topics { grid-template-columns: 1fr; } }
</style>
