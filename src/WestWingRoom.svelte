<script lang="ts">
  import TalkScene, { type TalkSpot } from './TalkScene.svelte';
  import WestWingPicture from './WestWingPicture.svelte';
  import { ovalOfficeDialogue } from './story-dialogue';

  let { room, amendments, onnotebook, onbill, onshop, onreturn }: {
    room: 'legislative' | 'operations' | 'preparation';
    amendments: string[];
    onnotebook: () => void; onbill: () => void; onshop: () => void; onreturn: () => void;
  } = $props();

  const names = { legislative: ['LEGISLATIVE', 'AFFAIRS', 'briefer'], operations: ['WEST WING', 'OPERATIONS', 'aide'], preparation: ['PREPARATION', 'ROOM', 'prep-aide'] };
  const spots = $derived<TalkSpot[]>({
    legislative: [
      { id: 'briefer', label: 'WEST WING BRIEFER', left: 40, top: 22, width: 21, height: 33, tag: 'inside', talk: { speaker: 'WEST WING BRIEFER', image: '/assets/portraits/small/west-wing-briefer-neutral.webp', text: '“The White House cannot pass a bill for Congress. But we do need to know who has questions and who needs an answer. What can I tell you?”', topics: [
        { label: 'WHAT DOES THIS OFFICE DO?', text: '“We are the link between the President and Congress. We listen to members, answer their questions, and tell the President what we hear.”' },
        { label: 'WHAT IS HE THINKING?', text: ovalOfficeDialogue.briefingSkeptical },
        { label: 'WHAT CAN THE PRESIDENT DO?', text: '“Sign the bill, and it becomes law. Veto it, and it goes back to Congress. That is a check on the lawmaking branch.”' },
        { label: 'WHAT ABOUT MY BILL?', text: amendments.length ? `“I read it. The committee added ${amendments.join(', ')}. Be ready to say why each change helps students.”` : '“I read it. It is short and clear. Be ready to say how it helps students.”' }
      ] } },
      { id: 'votes', label: 'VOTE BOARD', left: 22, top: 7, width: 20, height: 30, talk: { speaker: 'VOTE BOARD', text: 'Someone keeps these numbers fresh. The House has 435 members, so 218 is more than half. The Senate has 100, so 51 is more than half, but ending debate on most bills takes 60. Overriding a veto takes two-thirds of each.' } },
      { id: 'map', label: 'MAP OF THE STATES', left: 59, top: 7, width: 22.5, height: 30, talk: { speaker: 'MAP OF THE STATES', text: 'Tidy pins cover the map. Every state gets two senators, no matter its size. States with more people get more House members.' } },
      { id: 'calls', label: 'CALL SHEETS', left: 31, top: 53, width: 15, height: 26, talk: { speaker: 'CALL SHEETS', text: 'A long list of names and phone numbers. Beside each one is a note: “Wants to know the cost.” “Asked about rural schools.” “Call back after lunch.”' } },
      { id: 'shelf', label: 'LAW BOOKS', left: 83.500, top: 21, width: 14.500, height: 41, talk: { speaker: 'LAW BOOKS', text: 'A small copy of the Constitution sits in front. A bookmark is stuck in Article I, Section 7, the part that explains how a bill becomes a law.' } },
      { id: 'files', label: 'FILES', left: 4, top: 38, width: 15, height: 26, talk: { speaker: 'FILING CABINETS', text: 'The drawers are labeled SIGNED, VETOED and WAITING. A folder with your name on it is in the last one.' } }
    ],
    operations: [
      { id: 'aide', label: 'OPERATIONS AIDE', left: 39, top: 22, width: 22, height: 33, tag: 'inside', talk: { speaker: 'OPERATIONS AIDE', image: '/assets/portraits/small/west-wing-operations-aide-neutral.webp', text: '“The Oval Office is ready when you are. We try to make the important moments run on time. Need anything?”', topics: [
        { label: 'WHAT DOES THIS OFFICE DO?', text: '“Schedules, badges, rooms, mail, and lunch. If we do our job right, nobody notices.”' },
        { label: 'WHO WORKS HERE?', text: '“Hundreds of people. Some help every President, one after another. Government runs on people whose names never reach the news.”' },
        { label: 'WHAT IS THE CABINET?', text: '“The Vice President and the leaders of the executive departments, like State and Education. They advise the President.”' },
        { label: 'WHAT IF HE IS AWAY?', text: '“The work travels with the President. And if a President can no longer serve, the Vice President takes over.”' }
      ] } },
      { id: 'schedule', label: 'SCHEDULE', left: 7, top: 7, width: 23, height: 30, talk: { speaker: 'TODAY’S SCHEDULE', text: 'Nine o’clock, briefing. Ten o’clock, bill review. Eleven o’clock, press. Noon, Oval Office. Your name is written next to noon and underlined twice.' } },
      { id: 'clocks', label: 'CLOCKS', left: 32, top: 9, width: 8, height: 29, talk: { speaker: 'WORLD CLOCKS', text: 'It is five hours later in London. The President makes treaties and works with leaders of other countries, so this office always checks the time before placing a call.' } },
      { id: 'badges', label: 'VISITOR BADGES', left: 80.500, top: 8, width: 16, height: 28, talk: { speaker: 'VISITOR BADGES', text: 'Everyone who visits wears one, from fourth graders to prime ministers. One badge says REPRESENTATIVE. It is yours for the day.' } },
      { id: 'lunch', label: 'LUNCH ORDER', left: 58.500, top: 51, width: 11, height: 10, talk: { speaker: 'LUNCH ORDER', text: 'A half-finished sandwich, an apple and cold coffee. A sticky note says, “Eat this today. Not tomorrow.”' } },
      { id: 'mail', label: 'MAIL CART', left: 4, top: 41, width: 19, height: 31, talk: { speaker: 'MAIL CART', text: 'Letters from all over the country. Writing to elected leaders is one way people take part in their democracy. The First Amendment protects the right to ask the government for change.' } }
    ],
    preparation: [
      { id: 'prep-aide', label: 'PREPARATION AIDE', left: 27, top: 34, width: 16, height: 29, tag: 'inside', talk: { speaker: 'PREPARATION AIDE', text: ovalOfficeDialogue.prep, topics: [
        { label: 'STUDY MY NOTEBOOK', run: onnotebook }, { label: 'READ MY BILL', run: onbill },
        { label: 'BUY SUPPLIES', run: onshop }, { label: 'WHAT HAPPENS NEXT?', text: '“The Oval Office door is at the top of the hall. You can come back here as often as you like. You can look around inside, too. The questions begin when you tell the President you are ready.”' }
      ] } },
      { id: 'board', label: 'CHALKBOARD', left: 31, top: 6.500, width: 38, height: 31, tag: 'above', talk: { speaker: 'CHALKBOARD', text: 'If the President likes your bill, you choose from four answers and need 12 right. If he is not sure yet, you type each answer in 30 seconds and need 6 right.' } },
      { id: 'bill', label: 'BILL SCROLL', left: 6, top: 45, width: 16.500, height: 34, run: onbill },
      { id: 'notebook', label: 'NOTEBOOK', left: 46.500, top: 54, width: 12.500, height: 9, run: onnotebook },
      { id: 'shop', label: 'SUPPLY COUNTER', left: 73, top: 42, width: 25, height: 34, run: onshop },
      { id: 'window', label: 'WINDOW', left: 5, top: 7, width: 15.500, height: 30, talk: { speaker: 'WINDOW', text: 'You can see the lawn from here. Take one slow breath. You know more than you think you do.' } }
    ]
  }[room] as TalkSpot[]);
</script>

{#snippet picture()}<WestWingPicture {room} />{/snippet}
<TalkScene title={names[room][0]} accent={names[room][1]} label={`${names[room][0]} ${names[room][1]}`} {picture} {spots} opening={names[room][2]} {onreturn} />
