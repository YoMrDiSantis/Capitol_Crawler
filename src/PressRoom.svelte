<script lang="ts">
  import PressRoomPicture from './PressRoomPicture.svelte';
  import TalkScene, { type TalkSpot } from './TalkScene.svelte';
  import { abnerMendozaPressRoomDialogue as abner, ovalOfficeDialogue } from './story-dialogue';

  let { amendments, onreturn }: { amendments: string[]; onreturn: () => void } = $props();
  const spots = $derived<TalkSpot[]>([
    { id: 'abner', label: 'ABNER MENDOZA', left: 40, top: 21, width: 20, height: 43, tag: 'inside', talk: { speaker: 'PRESS SECRETARY · ABNER MENDOZA', image: '/assets/portraits/small/abner-mendoza-thoughtful.webp', text: abner.introduction, topics: [
      { label: 'WHAT IS IN MY BILL?', text: amendments.length ? `${abner.amendmentAvailable} “The committee added ${amendments.join(', ')}. Pick one and explain it in a single sentence.”` : abner.noAmendmentYet },
      { label: 'WHAT WILL REPORTERS ASK?', text: abner.followUp },
      { label: 'IS THE PRESIDENT READY?', image: '/assets/portraits/small/abner-mendoza-concerned.webp', text: ovalOfficeDialogue.briefingSkeptical },
      { label: 'WHAT DO YOU DO HERE?', image: '/assets/portraits/small/abner-mendoza-pleased.webp', text: '“I speak for the President. Reporters ask me questions, and I explain what the White House is doing and why. I have to be clear, and I have to be right.”' }
    ] } },
    { id: 'radio', label: 'RADIO REPORTER', left: 25.5, top: 64, width: 9, height: 12, tag: 'above', talk: { speaker: 'RADIO REPORTER', text: '“The First Amendment protects freedom of the press. That is why I can ask hard questions in this room and report the answers.”' } },
    { id: 'paper', label: 'NEWSPAPER REPORTER', left: 65.5, top: 64, width: 9, height: 12, tag: 'above', talk: { speaker: 'NEWSPAPER REPORTER', text: '“When a bill reaches the President, there are ten days to sign it or veto it, not counting Sundays. My editor has already asked me twice which one it will be.”' } },
    { id: 'student', label: 'STUDENT REPORTER', left: 45, top: 75, width: 10, height: 12, tag: 'above', talk: { speaker: 'STUDENT REPORTER', text: '“I write for my school paper! If the President vetoes your bill, Congress can still pass it with a two-thirds vote in the House and the Senate. I looked it up.”' } },
    { id: 'camera', label: 'TV CAMERA', left: 6, top: 46, width: 13, height: 27, talk: { speaker: 'TV CAMERA', text: 'The red light is on. This camera sends the briefing out live, so people across the country can watch their government explain itself.' } }
  ]);
</script>

{#snippet picture()}<PressRoomPicture />{/snippet}
<TalkScene title="PRESS" accent="ROOM" label="White House Press Room" {picture} {spots} opening="abner" {onreturn} />
