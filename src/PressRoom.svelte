<script lang="ts">
  import PointScene from './PointScene.svelte';
  import Portrait from './Portrait.svelte';
  import PressRoomPicture from './PressRoomPicture.svelte';
  import { abnerMendozaPressRoomDialogue as abner, ovalOfficeDialogue } from './story-dialogue';

  let { amendments, onreturn }: { amendments: string[]; onreturn: () => void } = $props();
  type Talk = { speaker: string; text: string; abner?: boolean };
  let talk = $state<Talk | null>({ speaker: 'PRESS SECRETARY · ABNER MENDOZA', text: abner.introduction, abner: true });

  const topics = $derived([
    { label: 'WHAT IS IN MY BILL?', text: amendments.length ? `${abner.amendmentAvailable} “The committee added ${amendments.join(', ')}. Pick one and explain it in a single sentence.”` : abner.noAmendmentYet },
    { label: 'WHAT WILL REPORTERS ASK?', text: abner.followUp },
    { label: 'IS THE PRESIDENT READY?', text: ovalOfficeDialogue.briefingSkeptical },
    { label: 'WHAT DO YOU DO HERE?', text: '“I speak for the President. Reporters ask me questions, and I explain what the White House is doing and why. I have to be clear, and I have to be right.”' }
  ]);
  const abnerTalk = (text: string = abner.introduction) => { talk = { speaker: 'PRESS SECRETARY · ABNER MENDOZA', text, abner: true }; };
  const say = (speaker: string, text: string) => () => { talk = { speaker, text }; };
</script>

{#snippet picture()}<PressRoomPicture />{/snippet}

<PointScene eyebrow="WHITE HOUSE · WEST WING" title="PRESS" accent="ROOM" status="CLICK PEOPLE TO TALK" back="← HALLWAY" onback={onreturn} label="White House Press Room" {picture} returnLabel="RETURN TO HALLWAY" {onreturn} hotspots={[
  { id: 'abner', label: 'ABNER MENDOZA', left: 40, top: 21, width: 20, height: 43, tag: 'inside', run: () => abnerTalk() },
  { id: 'radio', label: 'RADIO REPORTER', left: 25.5, top: 64, width: 9, height: 12, tag: 'above', run: say('RADIO REPORTER', '“The First Amendment protects freedom of the press. That is why I can ask hard questions in this room and report the answers.”') },
  { id: 'paper', label: 'NEWSPAPER REPORTER', left: 65.5, top: 64, width: 9, height: 12, tag: 'above', run: say('NEWSPAPER REPORTER', '“When a bill reaches the President, there are ten days to sign it or veto it, not counting Sundays. My editor has already asked me twice which one it will be.”') },
  { id: 'student', label: 'STUDENT REPORTER', left: 45, top: 75, width: 10, height: 12, tag: 'above', run: say('STUDENT REPORTER', '“I write for my school paper! If the President vetoes your bill, Congress can still pass it with a two-thirds vote in the House and the Senate. I looked it up.”') },
  { id: 'camera', label: 'TV CAMERA', left: 6, top: 46, width: 13, height: 27, tag: 'below', run: say('TV CAMERA', 'The red light is on. This camera sends the briefing out live, so people across the country can watch their government explain itself.') }
]}>
  {#if talk}
    <div class="modal-backdrop"><dialog class="office-secretary-dialogue press-talk" open aria-label={talk.speaker}>
      <div class="press-speaker">{#if talk.abner}<Portrait character="abner" name="Abner Mendoza" initials="AM" mood="thoughtful" />{/if}<div><p class="eyebrow">{talk.speaker}</p><p class="line">{talk.text}</p></div></div>
      {#if talk.abner}<div class="topics">{#each topics as topic}<button onclick={() => abnerTalk(topic.text)}>{topic.label}</button>{/each}</div>{/if}
      <button class="primary" onclick={() => talk = null}>BACK TO THE ROOM →</button>
    </dialog></div>
  {/if}
</PointScene>

<style>
  .press-speaker { display: flex; align-items: flex-start; gap: 18px; }
  .press-speaker > :global(:first-child:not(:last-child)) { flex: none; width: 96px; height: 96px; }
  .line { margin: 8px 0 0; font: .78rem/1.7 'Chivo Mono', monospace; }
  .topics { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 18px 0 8px; clear: both; }
  .topics button { padding: 10px; color: #f6e6bc; border: 3px solid #3a2a1e; background: #345e5b; font: 700 .66rem 'Pixelify Sans', sans-serif; cursor: pointer; }
  .topics button:hover, .topics button:focus-visible { color: #3a2a1e; background: #f0cd76; }
  @media (max-width: 600px) { .topics { grid-template-columns: 1fr; } .press-speaker { flex-direction: column; } }
</style>
