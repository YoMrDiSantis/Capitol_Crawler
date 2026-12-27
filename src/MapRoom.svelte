<script lang="ts">
  import { onMount } from 'svelte';
  import { clampGridPosition } from './grid';
  import CaucusGuide from './CaucusGuide.svelte';
  import { partyNames, type GuideId, type PartyId } from './party-guides';
  import Player from './Player.svelte';

  type RoomId = 'west-cloakroom' | 'east-cloakroom' | 'west-caucus' | 'east-caucus';
  type StudyFind = { question: string; answer: string };
  let { roomId, title, description, source, discovered, scoutAvailable, scoutTargets, playerSkinTone, playerPresentation, playerParty, ondiscover, onnotebook, onscout, onreturn }: { roomId: RoomId; title: string; description: string; source: string; discovered: boolean; scoutAvailable: boolean; scoutTargets: readonly string[]; playerSkinTone: string; playerPresentation: 'female' | 'male'; playerParty: 'D' | 'R'; ondiscover: (source: string) => StudyFind | undefined; onnotebook: () => void; onscout: () => void; onreturn: () => void } = $props();
  const tileSize = 50;
  let x = $state(500);
  let y = $state(700);
  let staffOpen = $state(false);
  let scoutOpen = $state(false);
  let studyOpen = $state<StudyFind | null>(null);
  let staffVisits = $state(0);
  let guideOpen = $state<GuideId | null>(null);
  /* Each pair of rooms is the same room in blue (west, Democrats) and red (east, Republicans). */
  let roomParty = $derived<PartyId>(roomId.startsWith('west') ? 'D' : 'R');
  let isCaucus = $derived(roomId.endsWith('caucus'));
  let partyColor = $derived(roomParty === 'D' ? 'blue' : 'red');
  type GuideSpot = { id: GuideId; label: string; x: number; y: number };
  let guideSpots = $derived<GuideSpot[]>(isCaucus ? [
    { id: 'history', label: 'PARTY HISTORIAN', x: 200, y: 300 },
    { id: 'positions', label: 'PLATFORM GUIDE', x: 800, y: 300 }
  ] : [{ id: 'cloakroom', label: 'CLOAKROOM ATTENDANT', x: 200, y: 300 }]);
  let guideSprites = $derived<Record<GuideId, string>>(roomParty === 'D'
    ? { history: '/assets/sprites/crowd/female-congresswoman-1-brown-walk.png', positions: '/assets/sprites/crowd/male-congressman-1-light-walk.png', cloakroom: '/assets/sprites/crowd/male-congressman-1-tan-walk.png' }
    : { history: '/assets/sprites/crowd/male-congressman-2-tan-walk.png', positions: '/assets/sprites/crowd/female-congresswoman-2-medium-walk.png', cloakroom: '/assets/sprites/crowd/female-congresswoman-2-dark-walk.png' });
  /* Furniture the player walks around: left, top, right, bottom at floor level. */
  const caucusSolids = [
    [0, 0, 1000, 150], [20, 0, 195, 186], [805, 0, 980, 186],
    [310, 340, 690, 474], [70, 290, 156, 340], [856, 290, 944, 340],
    [96, 490, 192, 550], [48, 640, 144, 690], [230, 650, 374, 706], [626, 650, 770, 706],
    [850, 640, 950, 700]
  ];
  const cloakroomSolids = [
    [0, 0, 1000, 150], [20, 0, 300, 174], [700, 0, 980, 174],
    [296, 318, 448, 366], [552, 318, 704, 366], [425, 415, 575, 500],
    [66, 300, 134, 345], [786, 290, 954, 332],
    [96, 490, 192, 550], [48, 640, 144, 690], [250, 650, 360, 706], [640, 650, 750, 706],
    [850, 640, 950, 700]
  ];
  const near = (spotX: number, spotY: number, reach = tileSize) => Math.max(Math.abs(x - spotX), Math.abs(y - spotY)) <= reach;
  let nearbyFind = $derived(near(150, 500));
  let nearbyStaff = $derived(near(800, 500));
  let nearbyScout = $derived(near(100, 650));
  let nearbyGuide = $derived(guideSpots.find((spot) => near(spot.x, spot.y)));
  let nearExit = $derived(y >= 700);
  let roomClass = $derived(`house-room-map ${roomId} party-room party-${roomParty}${isCaucus ? '' : ' cloak-room'}`);
  let cameraY = $derived(Math.max(-180, Math.min(0, 360 - y)));
  let scoutLabel = $derived(roomId === 'west-caucus' ? 'CAUCUS RESEARCHER' : roomId === 'east-caucus' ? 'DISTRICT AIDE' : roomId === 'west-cloakroom' ? 'CLOAKROOM STAFFER' : 'MESSAGE BOARD INTERN');
  let staffCopy = $derived(roomId === 'west-caucus'
    ? '“I have watched Rep. Priya Anand and Rep. Robin Yates. Priya wants proof the bill will work: mention evidence, repairs, and teacher training. Robin wants a practical reason to trust the bill: name one real result for schools, then explain the plan for making it happen. Use those ideas in their Rapport conversations.”'
    : roomId === 'east-caucus'
      ? '“I have a read on Rep. Selena Marsh and Rep. Diane Okafor. Selena listens for teamwork: say you will listen to different groups and build common ground. Diane wants a plan people can count on after the cameras leave. Tell her exactly who will do the work and how it will be paid for. Use those ideas in their Rapport conversations.”'
      : roomId === 'west-cloakroom'
        ? '“Rep. Hank Delgado and Rep. Gus Whitfield are the people to watch. Hank wants to know if the bill will work on a busy Monday in a real school. Gus wants proof that equipment, repairs, and training are planned. Give each one a practical answer in their Rapport conversation.”'
        : '“I have notes on Rep. Naomi Cho and Rep. Cyrus Boone. Naomi wants a plain explanation that families can understand. Cyrus wants proof you did your homework and know the rules. Use those ideas in their Rapport conversations.”');
  let staffEasterEgg = $derived(roomId === 'east-caucus'
    ? 'The District Aide shuts the folder with a sigh. “Again? Please stop bothering me. If you need another voice from the past, people say Lincoln still listens at the Memorial after dark.”'
    : roomId === 'west-caucus'
      ? 'The Caucus Researcher rubs their temples. “That is six times. Please stop bothering me. Try the Monument at night instead. Some visitors swear Washington is still out there.”'
      : roomId === 'west-cloakroom'
        ? 'The Cloakroom Staffer straightens a coat tag. “You have asked enough. People whisper that Washington walks near the Monument after dark. Go ask a ghost, not me.”'
        : 'The intern points toward the exit. “You have asked enough questions for one day. I heard Lincoln’s ghost may be a better listener at the Memorial after dark.”');

  function blocked(nextX: number, nextY: number) {
    const feet = nextY + 20;
    return (isCaucus ? caucusSolids : cloakroomSolids).some(([left, top, right, bottom]) => nextX > left && nextX < right && feet > top && feet < bottom)
      || guideSpots.some((spot) => spot.x === nextX && spot.y === nextY)
      || (nextX === 800 && nextY === 500);
  }
  function nudge(horizontal: number, vertical: number) {
    const nextX = clampGridPosition(x + horizontal * tileSize, 50, 950, tileSize);
    const nextY = clampGridPosition(y + vertical * tileSize, 50, 750, tileSize);
    if (blocked(nextX, nextY)) return;
    x = nextX;
    y = nextY;
  }
  function returnToHouse() {
    staffOpen = false;
    scoutOpen = false;
    (document.activeElement as HTMLElement | null)?.blur();
    onreturn();
  }
  function interact() {
    if (nearbyGuide) guideOpen = nearbyGuide.id;
    else if (nearbyFind && !discovered) studyOpen = ondiscover(source) ?? null;
    else if (nearbyFind || nearbyStaff) { staffVisits += 1; staffOpen = true; }
    else if (nearbyScout) scoutOpen = true;
    else if (nearExit) returnToHouse();
  }
  onMount(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.tagName === 'INPUT' || staffOpen || guideOpen || scoutOpen || studyOpen) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); nudge(-1, 0); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); nudge(1, 0); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); nudge(0, -1); }
      else if (event.key === 'ArrowDown') { event.preventDefault(); nudge(0, 1); }
      else if (['e', 'E', 'Enter'].includes(event.key)) { event.preventDefault(); interact(); }
    };
    window.addEventListener('keydown', keydown, true);
    return () => window.removeEventListener('keydown', keydown, true);
  });
</script>

<div class="house-room-overlay">
<main class={roomClass}>
  <header><button onclick={returnToHouse}>← HOUSE FLOOR</button><div><p>HOUSE SIDE ROOM</p><h1>{title}</h1></div><b>Explore the room</b></header>
  <section class="house-room-playfield grid-room modern-interior-room" style={`--tile-size:${tileSize}px`}>
    <div class="room-camera" style={`transform:translateY(${cameraY}px)`}>
      <div class="caucus-decor" aria-hidden="true">
        <div class="caucus-wall"></div>
        {#if isCaucus}
        <img class="wall-item" style="left:24px;top:38px;width:81px" src="/assets/house/house-bookshelf.png" alt="" />
        <img class="wall-item" style="left:110px;top:38px;width:81px" src="/assets/house/house-bookshelf.png" alt="" />
        <img class="wall-item" style="left:809px;top:38px;width:81px" src="/assets/house/house-bookshelf.png" alt="" />
        <img class="wall-item" style="left:895px;top:38px;width:81px" src="/assets/house/house-bookshelf.png" alt="" />
        <img style="left:210px;top:28px;width:68px" src="/assets/house/house-painting-capitol.svg" alt="" />
        <img style="left:722px;top:28px;width:68px" src="/assets/house/house-painting-portrait.svg" alt="" />
        {:else}
        <img style="left:24px;top:40px;width:130px" src="/assets/house/house-lockers.svg" alt="" />
        <img style="left:846px;top:40px;width:130px" src="/assets/house/house-lockers.svg" alt="" />
        {#each [166, 228, 716, 778] as rackX}<img style={`left:${rackX}px;top:56px;width:56px`} src="/assets/house/house-coat-rack.svg" alt="" />{/each}
        {/if}
        <img style="left:290px;top:24px;width:72px" src="/assets/house/house-window.svg" alt="" />
        <img style="left:638px;top:24px;width:72px" src="/assets/house/house-window.svg" alt="" />
        <div class="caucus-plaque"><img src={`/assets/house/caucus-${roomParty === 'D' ? 'donkey' : 'elephant'}.svg`} alt="" /><b>{isCaucus ? `${partyNames[roomParty].toUpperCase()} PARTY` : 'CLOAKROOM'}</b><small>{isCaucus ? `SINCE ${roomParty === 'D' ? '1828' : '1854'}` : partyNames[roomParty].toUpperCase()}</small></div>
        <img style="left:352px;top:52px;width:52px" src="/assets/house/house-flag.svg" alt="" />
        <img style="left:596px;top:52px;width:52px" src="/assets/house/house-flag.svg" alt="" />
        <div class="caucus-rug"></div>
        {#if isCaucus}
        <img style="left:320px;top:330px;width:360px" src={`/assets/house/house-conference-table${partyColor === 'blue' ? '-blue' : ''}.svg`} alt="" />
        <img style="left:70px;top:241px;width:86px" src="/assets/house/house-display-case.png" alt="" />
        <img style="left:852px;top:246px;width:96px" src="/assets/house/house-lectern.png" alt="" />
        <img style="left:230px;top:642px;width:144px" src={`/assets/house/house-sofa${partyColor === 'blue' ? '-blue' : ''}.svg`} alt="" />
        <img style="left:626px;top:642px;width:144px" src={`/assets/house/house-sofa${partyColor === 'blue' ? '-blue' : ''}.svg`} alt="" />
        {:else}
        <img style="left:300px;top:300px;width:144px" src={`/assets/house/house-sofa${partyColor === 'blue' ? '-blue' : ''}.svg`} alt="" />
        <img style="left:556px;top:300px;width:144px" src={`/assets/house/house-sofa${partyColor === 'blue' ? '-blue' : ''}.svg`} alt="" />
        <img style="left:425px;top:400px;width:150px" src="/assets/house/house-table-papers.svg" alt="" />
        <img style="left:70px;top:226px;width:60px" src="/assets/house/house-phone-booth.svg" alt="" />
        <img style="left:790px;top:240px;width:160px" src="/assets/house/house-snack-bar.svg" alt="" />
        <img style="left:250px;top:640px;width:110px" src="/assets/house/house-bench.png" alt="" />
        <img style="left:640px;top:640px;width:110px" src="/assets/house/house-bench.png" alt="" />
        {/if}
        <img style="left:852px;top:604px;width:48px" src="/assets/house/house-water-cooler.svg" alt="" />
        <img style="left:902px;top:604px;width:48px" src="/assets/house/house-plant.svg" alt="" />
        <div class="caucus-doormat"></div>
        <i class="caucus-aide aide-one" style={`background-image:url('/assets/sprites/crowd/male-congressman-${roomParty === 'D' ? '1-dark' : '2-light'}-walk.png')`}></i>
        <i class="caucus-aide aide-two" style={`background-image:url('/assets/sprites/crowd/female-congresswoman-${roomParty === 'D' ? '1-medium' : '2-brown'}-walk.png')`}></i>
      </div>
      {#each guideSpots as spot}<button class="caucus-npc" style={`left:${spot.x}px;top:${spot.y}px`} onclick={() => guideOpen = spot.id}><span aria-hidden="true">!</span><i aria-hidden="true" style={`background-image:url('${guideSprites[spot.id]}')`}></i><b>{spot.label}</b></button>{/each}
    <button class:found={discovered} class="room-study-find" onclick={() => { if (!discovered) studyOpen = ondiscover(source) ?? null; else staffOpen = true; }}><span>{discovered ? '✓' : '✦'}</span><b>{discovered ? 'STUDY FIND LOGGED' : 'REFERENCE MATERIAL'}</b></button>
    <button class="room-staffer" onclick={() => { staffVisits += 1; staffOpen = true; }}><i aria-hidden="true"></i><b>{scoutLabel}</b></button>
    <button class:scouted={scoutAvailable} class="room-scout" onclick={() => scoutOpen = true}><span>◎</span><b>{scoutAvailable ? 'SCOUT INTEL LOGGED' : 'SCOUT NOTES'}</b></button>
    <Player {x} {y} skinTone={playerSkinTone} presentation={playerPresentation} party={playerParty} />
    </div>
    {#if nearbyGuide}<div class="room-prompt">E · TALK TO {nearbyGuide.label}</div>{:else if nearbyStaff}<div class="room-prompt">E · TALK TO {scoutLabel}</div>{:else if nearbyFind}<div class="room-prompt">E · {discovered ? 'ASK ABOUT REFERENCE MATERIAL' : 'SEARCH REFERENCE MATERIAL'}</div>{:else if nearbyScout}<div class="room-prompt">E · {scoutAvailable ? 'REVIEW SCOUT NOTES' : 'ASK FOR SCOUTING NOTES'}</div>{:else if nearExit}<div class="room-prompt">E · RETURN TO HOUSE FLOOR</div>{/if}
  </section>
  <div class="corner-map-controls"><button onclick={() => nudge(0,-1)}>▲</button><button onclick={() => nudge(-1,0)}>◀</button><button class="interact" onclick={interact}>E</button><button onclick={() => nudge(1,0)}>▶</button><button onclick={() => nudge(0,1)}>▼</button></div>
  <footer>{description}</footer>
</main>
</div>

  {#if guideOpen}<CaucusGuide party={roomParty} guideId={guideOpen} sprite={guideSprites[guideOpen]} onclose={() => { guideOpen = null; (document.activeElement as HTMLElement | null)?.blur(); }} />{/if}
  {#if staffOpen}<div class="modal-backdrop"><dialog class="house-room-dialog" open><button class="close" onclick={() => { staffOpen = false; (document.activeElement as HTMLElement | null)?.blur(); }}>×</button><header><i aria-hidden="true"></i><div><p>{scoutLabel}</p><h2>{staffVisits >= 6 ? 'ENOUGH QUESTIONS' : 'A QUICK WORD'}</h2></div></header><section class="room-dialogue"><p><b>{scoutLabel}:</b> {staffVisits >= 6 ? staffEasterEgg : staffCopy}</p></section><button class="primary" onclick={() => { staffOpen = false; (document.activeElement as HTMLElement | null)?.blur(); }}>{staffVisits >= 6 ? 'LEAVE THEM ALONE →' : 'THANKS, I WILL TRY THAT →'}</button></dialog></div>{/if}
  {#if studyOpen}<div class="modal-backdrop"><dialog class="house-room-dialog study-find-dialog" open><button class="close" aria-label="Close study find" onclick={() => studyOpen = null}>×</button><header><i aria-hidden="true"></i><div><p>REFERENCE SHELF</p><h2>NOTEBOOK UPDATED</h2></div></header><section class="room-dialogue"><p><b>Study sheet:</b> {studyOpen.question}</p><p class="accepted-answer"><b>Accepted answer:</b> {studyOpen.answer}</p><p>You earned 15 INF. This question and its answers are now saved in your Notebook.</p></section><button class="primary" onclick={() => { studyOpen = null; onnotebook(); }}>OPEN NOTEBOOK →</button><button class="text-button room-continue" onclick={() => studyOpen = null}>KEEP EXPLORING</button></dialog></div>{/if}
{#if scoutOpen}<div class="modal-backdrop"><dialog class="house-room-dialog" open><button class="close" onclick={() => scoutOpen = false}>×</button><p class="eyebrow">{scoutLabel}</p><h2>SCOUTING INTEL</h2><p>“I have watched the floor long enough to know that every Representative listens for something different. I can give you one useful read, but you still have to make the right case.”</p><p class="room-note">Use the clue in the leader’s Rapport conversation. Strong Rapport can make an encounter easier; scouting never supplies an answer.</p><button class="primary" onclick={() => { onscout(); scoutOpen = false; }}>LOG INTEL →</button></dialog></div>{/if}
