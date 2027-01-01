<script lang="ts">
  import Speaker from './Speaker.svelte';
  import { isCorrectCivicsAnswer } from './civics-validation';
  import CommitteePicture from './CommitteePicture.svelte';
  import { committeeChangesToPass, committeeMembers, committeeQuestionCount, type CommitteeMember } from './committee-members';
  import { displayChoice, questionChoices } from './game';
  import type { CivicsQuestion } from './civics-questions';
  import PointScene from './PointScene.svelte';
  import { committeeDialogue } from './story-dialogue';

  let { questions, committeeVotes, hasPowerUp, superPacAvailable, adaPrepared, easy, onstudy, onusesuperpac, oncomplete }: {
    questions: CivicsQuestion[];
    committeeVotes: number;
    hasPowerUp: boolean;
    superPacAvailable: boolean;
    adaPrepared: boolean;
    easy: boolean;
    onstudy: () => void;
    onusesuperpac: () => void;
    oncomplete: (result: { approvals: number; amendments: string[] }) => void;
  } = $props();

  let stage = $state<'clerk' | 'room' | 'pitch' | 'question' | 'feedback' | 'finished'>('clerk');
  let member = $state<CommitteeMember>(committeeMembers[0]);
  // Every member the player answered, and whether the answer was right.
  let answered = $state<Record<string, boolean>>({});
  let studyFound = $state(false);

  let asked = $derived(Object.keys(answered).length);
  let changes = $derived(committeeMembers.filter((item) => answered[item.id]));
  let passed = $derived(changes.length >= committeeChangesToPass);
  let question = $derived(questions[(stage === 'feedback' ? asked - 1 : asked) % questions.length]);
  let choiceCount = $derived.by(() => {
    // Rep. Reinholt goes easier on a player who came prepared with a Rotunda tool.
    if (easy || (member.id === 'otis' && hasPowerUp)) return 3;
    return !adaPrepared && asked % 2 ? 12 : 4;
  });

  function meet(next: CommitteeMember) {
    member = next;
    stage = 'pitch';
  }
  function submit(value: string) {
    answered = { ...answered, [member.id]: isCorrectCivicsAnswer(question, value, 0) };
    stage = 'feedback';
  }
  function finish(useSuperPac: boolean) {
    if (useSuperPac) onusesuperpac();
    oncomplete({ approvals: changes.length + (useSuperPac ? 2 : 0), amendments: changes.map((item) => item.change) });
  }
</script>

{#snippet picture()}<CommitteePicture {answered} filesFound={studyFound} />{/snippet}

<div class="committee-hearing">
  <PointScene eyebrow="HOUSE COMMITTEE MARKUP · ROOM 214" title="THE COMMITTEE" accent="HEARING" status={`QUESTION ${Math.min(asked + 1, committeeQuestionCount)} OF ${committeeQuestionCount}`} label="Committee hearing room" {picture} hotspots={[
    ...committeeMembers.map((item, index) => ({ id: item.id, label: item.name.split(' ').at(-1)!.toUpperCase(), left: (90 + index * 50 - 22) / 4.8, top: 32, width: 44 / 4.8, height: 23, done: answered[item.id], disabled: item.id in answered || asked >= committeeQuestionCount, run: () => meet(item) })),
    { id: 'clerk', label: 'CLERK TANAKA', left: 1.5, top: 56, width: 14, height: 34, tag: 'inside' as const, run: () => stage = 'clerk' },
    { id: 'files', label: studyFound ? 'FILES FOUND' : 'REFERENCE FILES', left: 87.5, top: 55, width: 11, height: 34, done: studyFound, disabled: studyFound, tag: 'inside' as const, run: () => { studyFound = true; onstudy(); } }
  ]}>
    <section class="bill" aria-label="Your bill so far">
      <h2>YOUR BILL SO FAR</h2>
      {#if !changes.length}<p>Click a committee member to hear the change they want.</p>{/if}
      <ol><li>Faster, reliable internet for public schools</li><li>New learning and accessibility tools</li><li>Teacher training and repairs</li>{#each changes as item (item.id)}<li class="added"><b>{item.change}.</b> {item.summary} <i>Added by {item.name}</i></li>{/each}</ol>
    </section>

    {#if stage !== 'room'}
      <div class="modal-backdrop"><dialog class="office-secretary-dialogue hearing" open aria-labelledby="hearing-title">
        {#if stage === 'clerk'}
          <Speaker face="committee-clerk-hiroshi-tanaka-neutral" name="Hiroshi Tanaka">
            <p class="eyebrow">COMMITTEE CLERK · HIROSHI TANAKA</p><h2 id="hearing-title">WELCOME TO MARKUP</h2>
            <p>“This is where a bill gets its details. Seven members sit on this committee, and each one wants to change your bill.”</p>
          </Speaker>
          <p>“You have time for {committeeQuestionCount} of them. Click a member to hear their idea. If you like it, answer their question. A correct answer adds their change to your bill.”</p>
          <p>“Add at least {committeeChangesToPass} changes and the full committee will support you. Choose well.”</p>
          <button class="primary" onclick={() => stage = 'room'}>LOOK AROUND THE ROOM →</button>
        {:else if stage === 'pitch'}
          <p class="eyebrow">{member.role.toUpperCase()}</p><h2 id="hearing-title">{member.name.toUpperCase()}</h2>
          <p>{member.pitch}</p>
          <div class="change"><small>THE CHANGE</small><b>{member.change}</b><span>{member.summary}</span></div>
          <div class="actions"><button onclick={() => stage = 'room'}>HEAR SOMEONE ELSE</button><button class="primary" onclick={() => stage = 'question'}>ANSWER THEIR QUESTION →</button></div>
        {:else if stage === 'question'}
          <p class="eyebrow">{member.name.toUpperCase()} · USCIS QUESTION {question.id}</p><h2 id="hearing-title">{question.prompt}</h2>
          <div class="choices" class:matrix={choiceCount === 12}>{#each questionChoices(question, choiceCount) as choice}<button onclick={() => submit(displayChoice(question, choice))}>{displayChoice(question, choice)}</button>{/each}</div>
        {:else if stage === 'feedback'}
          <p class="eyebrow">{member.name.toUpperCase()}</p><h2 id="hearing-title">{answered[member.id] ? 'CHANGE ADDED TO YOUR BILL' : 'CHANGE NOT ADDED'}</h2>
          {#if answered[member.id]}<div class="change"><small>NEW IN YOUR BILL</small><b>{member.change}</b><span>{member.summary}</span></div>
          {:else}<p>{committeeDialogue.rejection}</p><p>One accepted answer is “{question.acceptedAnswers[0]}.”</p>{/if}
          <button class="primary" onclick={() => stage = asked >= committeeQuestionCount ? 'finished' : 'room'}>{asked >= committeeQuestionCount ? 'FINISH THE HEARING' : `BACK TO THE ROOM · ${committeeQuestionCount - asked} LEFT`} →</button>
        {:else}
          <Speaker face={`committee-clerk-hiroshi-tanaka-${passed ? 'pleased' : 'neutral'}`} name="Hiroshi Tanaka">
            <p class="eyebrow">COMMITTEE CLERK · HIROSHI TANAKA</p><h2 id="hearing-title">{passed ? 'THE COMMITTEE SUPPORTS YOUR BILL' : 'THE BILL MOVES ON, WITH LESS SUPPORT'}</h2>
            <p>{passed ? committeeDialogue.pass : committeeDialogue.incomplete}</p>
          </Speaker>
          {#if changes.length}<ul>{#each changes as item (item.id)}<li><b>{item.change}</b> · {item.name}</li>{/each}</ul>{/if}
          <p class="votes">{passed ? `+${committeeVotes} HOUSE VOTES` : '+15 HOUSE VOTES'}</p>
          <div class="actions">{#if !passed && superPacAvailable && changes.length + 2 >= committeeChangesToPass}<button onclick={() => finish(true)}>USE SUPER PAC · +2 APPROVALS</button>{/if}<button class="primary" onclick={() => finish(false)}>RETURN TO THE HOUSE →</button></div>
        {/if}
      </dialog></div>
    {/if}
  </PointScene>
</div>

<style>
  .committee-hearing { position: fixed; inset: 0; z-index: 19; overflow: auto; }
  .bill { width: min(1000px, 96vw); margin: 0 auto 130px; padding: 16px 20px; color: #2a1d11; border: 6px solid #3a2a1e; outline: 3px solid #d5ad5b; background: #f1e1b9; }
  .bill h2 { margin: 0 0 8px; font: 700 1rem 'Pixelify Sans', sans-serif; letter-spacing: .06em; }
  .bill ol { display: grid; gap: 5px; margin: 0; padding-left: 26px; font: .72rem/1.5 'Chivo Mono', monospace; }
  .bill p { margin: 0 0 8px; font: .72rem 'Chivo Mono', monospace; }
  .bill i { color: #7a4a2c; font-style: normal; font-size: .62rem; }
  .added { padding: 5px 8px; border-left: 4px solid #5d8f4a; background: #dfe3b4; }
  .hearing { max-height: 88vh; overflow: auto; }
  .hearing h2 { font-size: 1.35rem; }
  .change { display: grid; gap: 4px; margin: 12px 0; padding: 12px 14px; border: 3px solid #3a2a1e; background: #fff6d8; font: .72rem/1.5 'Chivo Mono', monospace; }
  .change small { color: #7a4a2c; font-weight: 800; letter-spacing: .1em; }
  .change b { font: 700 1.05rem 'Pixelify Sans', sans-serif; }
  .actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; }
  .actions button:not(.primary) { margin-top: 8px; padding: 10px 14px; color: #f6e6bc; border: 3px solid #3a2a1e; background: #345e5b; font: 700 .7rem 'Pixelify Sans', sans-serif; cursor: pointer; }
  .hearing ul { padding-left: 20px; font: .72rem/1.7 'Chivo Mono', monospace; }
  .votes { color: #345e5b; font-weight: 800; }
</style>
