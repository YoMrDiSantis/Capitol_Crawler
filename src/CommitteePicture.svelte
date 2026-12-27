<script lang="ts">
  import { committeeMembers } from './committee-members';
  let { answered, filesFound }: { answered: Record<string, boolean>; filesFound: boolean } = $props();
  const seat = (index: number) => 90 + index * 50;
</script>

{#snippet bust(x: number, y: number, size: number, sprite: string)}
  <svg x={x - size / 2} {y} width={size} height={size} viewBox="16 8 40 40"><image href={`/assets/sprites/crowd/${sprite}-walk.png`} width="288" height="288" style="image-rendering:pixelated" /></svg>
{/snippet}

<svg viewBox="0 0 480 272" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
  <defs>
    <pattern id="committee-panel" width="40" height="96" patternUnits="userSpaceOnUse"><rect width="40" height="96" fill="#5b3420" /><path d="M4 6h32v84H4z" fill="#3c2115" /><path d="M6 8h28v80H6z" fill="#6b4128" /><path d="M6 8h28v2H6z" fill="#8f5a38" /></pattern>
    <pattern id="committee-carpet" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#7a1f25" /><path d="M11 3h2v2h2v2h2v2h-2v2h-2v2h-2v-2H9V9H7V7h2V5h2z" fill="#8e2f33" /><path d="M11 7h2v2h-2z" fill="#c39a50" /></pattern>
  </defs>
  <rect width="480" height="272" fill="url(#committee-panel)" /><rect width="480" height="10" fill="#24140d" /><rect y="7" width="480" height="3" fill="#a56f45" />
  <path d="M176 10h128v126H176z" fill="#1d4173" />{#each Array(9) as _, index}<path d={`M${178 + index * 14} 10h5v126h-5z`} fill="#163358" />{/each}<path d="M176 10h128v8H176z" fill="#7b2327" /><path d="M176 18h128v2H176z" fill="#d6b15a" />
  <g shape-rendering="geometricPrecision"><circle cx="240" cy="52" r="27" fill="#d6b15a" /><circle cx="240" cy="52" r="24" fill="#f4e6b8" /><circle cx="240" cy="52" r="17" fill="#1f3f73" /><path d="M240 39l4 9 10 1-7.500 6.500 2 9.500-8.500-5-8.500 5 2-9.500-7.500-6.500 10-1z" fill="#f4e6b8" /></g>
  <image href="/assets/house/house-window.svg" x="54" y="18" width="62" height="72" /><image href="/assets/house/house-window.svg" x="364" y="18" width="62" height="72" />
  <image href="/assets/house/house-flag.svg" x="140" y="30" width="48" height="96" /><image href="/assets/house/house-flag.svg" x="292" y="30" width="48" height="96" />
  <rect y="190" width="480" height="82" fill="url(#committee-carpet)" /><rect y="186" width="480" height="6" fill="#24140d" />
  <!-- Seven members behind the dais -->
  {#each committeeMembers as member, index}
    <path d={`M${seat(index) - 19} 88h38v50h-38z`} fill="#24140d" /><path d={`M${seat(index) - 17} 90h34v46h-34z`} fill="#4f141b" /><path d={`M${seat(index) - 17} 90h34v2h-34z`} fill="#d6b15a" />
    {@render bust(seat(index), 90, 50, member.sprite)}
  {/each}
  <path d="M60 134h360v64H60z" fill="#24140d" /><path d="M62 136h356v8H62z" fill="#a56f45" /><path d="M62 136h356v2H62z" fill="#c98f5e" /><path d="M64 146h352v50H64z" fill="#6b4128" />
  {#each committeeMembers as member, index}
    <path d={`M${seat(index) - 20} 164h40v28h-40z`} fill="#4a2c1b" /><path d={`M${seat(index) - 18} 166h36v24h-36z`} fill="#7a4a2c" />
    <path d={`M${seat(index) - 1} 124h2v12h-2z`} fill="#0d1418" /><path d={`M${seat(index) - 2} 121h4v5h-4z`} fill="#3b4a4c" />
    {#if member.id in answered}<g shape-rendering="geometricPrecision"><circle cx={seat(index)} cy="178" r="9" fill={answered[member.id] ? '#5d8f4a' : '#a3423b'} stroke="#f4e6b8" stroke-width="1.500" /><path d={answered[member.id] ? `M${seat(index) - 4} 178l3 3 5-6` : `M${seat(index) - 3} 175l6 6m0-6l-6 6`} fill="none" stroke="#fff" stroke-width="2" /></g>{/if}
  {/each}
  <!-- The clerk's desk -->
  {@render bust(36, 152, 52, 'male-congressman-1-light')}
  <path d="M4 200h72v46H4z" fill="#24140d" /><path d="M6 202h68v8H6z" fill="#a56f45" /><path d="M8 212h64v32H8z" fill="#6b4128" /><path d="M14 216h24v22H14zM42 216h24v22H42z" fill="#4a2c1b" /><path d="M50 193h16v9H50z" fill="#f3ead0" /><path d="M52 195h12v1H52zM52 198h9v1h-9z" fill="#8c8370" />
  <!-- The bill on the witness table -->
  <path d="M172 214h136v44H172z" fill="#24140d" /><path d="M174 216h132v12H174z" fill="#a56f45" /><path d="M174 216h132v2H174z" fill="#c98f5e" /><path d="M178 230h124v26H178z" fill="#1f5a56" /><path d="M178 230h124v3H178z" fill="#d6b15a" /><path d="M222 206h36v16h-36z" fill="#24140d" /><path d="M223 207h34v14h-34z" fill="#f3ead0" /><path d="M227 210h26v1h-26zM227 213h22v1h-22zM227 216h26v1h-26z" fill="#8c8370" /><path d="M200 200h2v18h-2zM278 200h2v18h-2z" fill="#0d1418" /><path d="M198 196h6v6h-6zM276 196h6v6h-6z" fill="#3b4a4c" />
  <!-- Reference files -->
  <path d="M424 150h46v92h-46z" fill="#14242c" />{#each [152, 182, 212] as y}<path d={`M426 ${y}h42v28h-42z`} fill="#7d8b8f" /><path d={`M426 ${y}h42v3h-42z`} fill="#aab6b8" /><path d={`M438 ${y + 7}h18v7h-18z`} fill="#f3ead0" /><path d={`M441 ${y + 18}h12v3h-12z`} fill="#3b4a4c" />{/each}
  {#if filesFound}<path d="M426 176h42v18h-42z" fill="#3b4a4c" /><path d="M430 170h34v16h-34z" fill="#d3ab78" /><path d="M434 166h26v10h-26z" fill="#f3ead0" />{/if}
</svg>
