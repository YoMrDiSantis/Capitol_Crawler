<script lang="ts">
  let { room }: { room: 'legislative' | 'operations' | 'preparation' } = $props();
  const walls = { legislative: ['#6f8d7c', '#648170'], operations: ['#7d95a8', '#71899c'], preparation: ['#c9a77c', '#bd9a6f'] };
  const house = (name: string) => `/assets/house/${name}`;
  let [wall, stripe] = $derived(walls[room]);
</script>

{#snippet frame(x: number, y: number, w: number, h: number, fill: string)}
  <rect {x} {y} width={w} height={h} fill="#24140d" /><rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} fill="#a56f45" /><rect x={x + 1} y={y + 1} width={w - 2} height="2" fill="#c98f5e" /><rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} {fill} />
{/snippet}
{#snippet desk(x: number, y: number, w: number)}
  <rect {x} {y} width={w} height="62" fill="#24140d" /><rect x={x - 5} {y} width={w + 10} height="13" fill="#24140d" /><rect x={x - 3} y={y + 2} width={w + 6} height="9" fill="#a56f45" /><rect x={x - 3} y={y + 2} width={w + 6} height="2" fill="#c98f5e" /><rect x={x + 2} y={y + 13} width={w - 4} height="47" fill="#6b4128" />
  {#each [x + 7, x + w - 39] as panel}<rect x={panel} y={y + 18} width="32" height="37" fill="#4a2c1b" /><rect x={panel + 2} y={y + 20} width="28" height="33" fill="#7a4a2c" /><rect x={panel + 12} y={y + 34} width="8" height="3" fill="#d6b15a" />{/each}
  <g shape-rendering="geometricPrecision"><circle cx={x + w / 2} cy={y + 36} r="14" fill="#d6b15a" /><circle cx={x + w / 2} cy={y + 36} r="11.500" fill="#1f3f73" /><path d={`M${x + w / 2 - 6} ${y + 40}v-5h2v-2h8v2h2v5z`} fill="#f4f0e0" /><path d={`M${x + w / 2 - 2} ${y + 33}l2-4 2 4z`} fill="#f4f0e0" /></g>
{/snippet}
{#snippet papers(x: number, y: number)}<path d={`M${x} ${y + 6}h24v6h-24z`} fill="#8c8370" /><path d={`M${x + 1} ${y + 3}h23v6h-23z`} fill="#dcd2b4" /><path d={`M${x} ${y}h23v6h-23z`} fill="#f6eed6" /><path d={`M${x + 3} ${y + 2}h15v1h-15z`} fill="#8c8370" />{/snippet}
{#snippet phone(x: number, y: number)}<path d={`M${x} ${y + 5}h22v9h-22z`} fill="#14242c" /><path d={`M${x + 6} ${y + 6}h10v6h-10z`} fill="#4b636b" /><path d={`M${x - 2} ${y}h6v5h14v-5h6v7h-26z`} fill="#26404a" />{/snippet}
{#snippet lamp(x: number, y: number)}<ellipse cx={x + 9} cy={y + 14} rx="30" ry="20" fill="#ffe9a8" opacity=".25" shape-rendering="geometricPrecision" /><path d={`M${x} ${y}h18v8h-18z`} fill="#1f6b55" /><path d={`M${x} ${y}h18v2h-18z`} fill="#3f9478" /><path d={`M${x + 8} ${y + 8}h3v13h-3zM${x + 3} ${y + 21}h13v3h-13z`} fill="#d6b15a" />{/snippet}
{#snippet clock(x: number, y: number, hour: number, minute: number, name: string)}
  <g shape-rendering="geometricPrecision"><circle cx={x} cy={y} r="14" fill="#24140d" /><circle cx={x} cy={y} r="12" fill="#f6eed6" />{#each [0, 90, 180, 270] as turn}<path transform={`rotate(${turn} ${x} ${y})`} d={`M${x - .7} ${y - 11}h1.400v3h-1.400z`} fill="#24140d" />{/each}<path transform={`rotate(${hour * 30} ${x} ${y})`} d={`M${x - 1} ${y - 6}h2v7h-2z`} fill="#24140d" /><path transform={`rotate(${minute * 6} ${x} ${y})`} d={`M${x - .6} ${y - 9.500}h1.200v10h-1.200z`} fill="#b3302f" /></g>
  <text {x} y={y + 21} text-anchor="middle" class="tiny" fill="#fff6d8">{name}</text>
{/snippet}

<svg viewBox="0 0 480 272" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
  <defs>
    <pattern id="ww-wall" width="16" height="160" patternUnits="userSpaceOnUse"><rect width="16" height="160" fill={wall} /><rect width="8" height="160" fill={stripe} /></pattern>
    <pattern id="ww-panel" width="60" height="50" patternUnits="userSpaceOnUse" y="112"><rect width="60" height="50" fill="#efe6cc" /><path d="M6 8h48v32H6z" fill="#cdbf98" /><path d="M8 10h46v30H8z" fill="#fff9e6" /><path d="M9 11h43v27H9z" fill="#efe6cc" /></pattern>
    <pattern id="ww-wood" width="80" height="24" patternUnits="userSpaceOnUse"><rect width="80" height="24" fill="#7b4b2c" /><path d="M0 0h80v1H0zM0 12h80v1H0zM24 0h1v12h-1zM60 12h1v12h-1z" fill="#54301c" /><path d="M4 5h14v1H4zM36 8h20v1H36zM8 18h22v1H8zM66 16h10v1H66z" fill="#8f5a38" /></pattern>
    <pattern id="ww-rug" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill={room === 'legislative' ? '#24506b' : '#7a1f25'} /><path d="M11 3h2v2h2v2h2v2h-2v2h-2v2h-2v-2H9V9H7V7h2V5h2z" fill={room === 'legislative' ? '#31637f' : '#8e2f33'} /><path d="M11 7h2v2h-2z" fill="#c39a50" /></pattern>
  </defs>
  <rect width="480" height="164" fill="url(#ww-wall)" /><rect width="480" height="11" fill="#cdbf98" /><rect width="480" height="8" fill="#fff9e6" />
  <rect y="112" width="480" height="50" fill="url(#ww-panel)" /><rect y="109" width="480" height="4" fill="#fff9e6" /><rect y="113" width="480" height="1" fill="#a89a72" /><rect y="158" width="480" height="6" fill="#fff9e6" />
  <rect y="164" width="480" height="108" fill="url(#ww-wood)" /><rect y="164" width="480" height="5" fill="#2a160c" opacity=".4" />
  <path d="M96 182h288l34 78H62z" fill="#d8b76b" /><path d="M99 185h282l31 72H68z" fill="url(#ww-rug)" />

  {#if room === 'legislative'}
    <image href={house('house-window.svg')} x="24" y="18" width="70" height="82" />
    <!-- Vote board -->
    {@render frame(108, 20, 92, 78, '#f6f4ea')}
    <g class="board" fill="#1f3f73"><text x="154" y="35" text-anchor="middle">VOTES NEEDED</text><path d="M118 39h72v1h-72z" /><text x="118" y="51">HOUSE</text><text x="190" y="51" text-anchor="end">218</text><text x="118" y="64">SENATE</text><text x="190" y="64" text-anchor="end">51</text><g fill="#b3302f"><text x="118" y="77">END DEBATE</text><text x="190" y="77" text-anchor="end">60</text><text x="118" y="90">OVERRIDE</text><text x="190" y="90" text-anchor="end">2/3</text></g></g>
    <!-- Map of the states -->
    {@render frame(284, 20, 106, 78, '#a9c8cf')}
    <path d="M296 36h44l6 4 8-3 8 5 8-6 9-1-2 9-7 8 1 9-7 8 4 12-4 1-7-9-13 1-7 8-5-7-10-1-12-5-10-13z" fill="#6d7f50" /><path d="M296 36h44l6 4 8-3 8 5 8-6 9-1-1 4-8 3-8 5-8-4-8 3-6-3h-42z" fill="#d7c98f" /><path d="M298 38h43l5 4 8-3 8 5 8-6 7-1-2 7-7 8 1 9-7 8 3 9-1 0-7-9-14 1-6 7-4-6-11-1-12-5-9-12z" fill="#d7c98f" /><path d="M312 38v24M326 38v31M341 40v31M354 40v28M299 51h72M306 61h64" stroke="#a48f56" fill="none" />
    {#each [[306, 45, 1], [319, 56, 0], [333, 46, 1], [348, 54, 0], [362, 48, 1], [334, 65, 1], [360, 63, 0], [318, 44, 0]] as [x, y, kind]}<path d={`M${x} ${y}h3v3h-3z`} fill={kind ? '#b3302f' : '#1f3f73'} />{/each}
    <image href={house('house-bookshelf.png')} x="402" y="58" width="68" height="112" preserveAspectRatio="none" />
    <!-- Filing cabinets -->
    {#each [22, 56] as x}<rect {x} y="104" width="32" height="70" fill="#14242c" />{#each [106, 129, 152] as y}<rect x={x + 2} {y} width="28" height="20" fill="#7d8b8f" /><rect x={x + 2} {y} width="28" height="2" fill="#aab6b8" /><rect x={x + 10} y={y + 5} width="12" height="5" fill="#f3ead0" /><rect x={x + 12} y={y + 13} width="8" height="2" fill="#3b4a4c" />{/each}{/each}
    <image href={house('house-plant.svg')} x="86" y="92" width="38" height="76" />
    <image href="/assets/portraits/small/west-wing-briefer-neutral.webp" x="191" y="58" width="104" height="104" class="sharp" />
    {@render desk(152, 152, 180)}{@render lamp(158, 131)}{@render papers(186, 145)}{@render papers(192, 139)}{@render phone(292, 141)}
  {:else if room === 'operations'}
    <!-- Schedule -->
    {@render frame(36, 20, 106, 80, '#f6f4ea')}
    <g class="board" fill="#1f3f73"><text x="89" y="35" text-anchor="middle">TODAY</text><path d="M46 39h86v1H46z" /><text x="46" y="51">9:00  BRIEFING</text><text x="46" y="64">10:00 BILL REVIEW</text><text x="46" y="77">11:00 PRESS</text><text x="46" y="90" fill="#b3302f">NOON  OVAL OFFICE</text></g>
    {@render clock(172, 40, 9, 0, 'WASHINGTON')}{@render clock(172, 80, 2, 0, 'LONDON')}
    <image href={house('house-window.svg')} x="304" y="18" width="70" height="82" />
    <!-- Visitor badges on hooks -->
    {@render frame(388, 24, 74, 72, '#8a5a38')}
    {#each [0, 1, 2, 3, 4, 5] as index}{@const x = 396 + index % 3 * 21}{@const y = 32 + Math.floor(index / 3) * 28}<path d={`M${x + 7} ${y}h2v7h-2z`} fill="#b3302f" /><rect {x} y={y + 6} width="16" height="18" fill="#24140d" /><rect x={x + 1} y={y + 7} width="14" height="16" fill="#fff9e6" /><rect x={x + 1} y={y + 7} width="14" height="4" fill={index % 2 ? '#b3302f' : '#1f4f93'} /><path d={`M${x + 5} ${y + 13}h6v5h-6zM${x + 3} ${y + 19}h10v2h-10z`} fill="#8c8370" />{/each}
    <!-- Mail cart -->
    <path d="M22 130h84v5H22zM22 166h84v5H22zM22 130h4v56h-4zM102 130h4v56h-4z" fill="#3b4a4c" /><path d="M20 126h88v5H20z" fill="#7d8b8f" /><path d="M28 116h20v11H28z" fill="#d3ab78" /><path d="M50 112h16v15H50z" fill="#f3ead0" /><path d="M52 115h9v2h-9z" fill="#b3302f" /><path d="M69 118h29v9H69z" fill="#c09259" /><path d="M81 118h4v9h-4z" fill="#f0d98c" /><path d="M30 148h30v18H30z" fill="#c09259" /><path d="M64 153h34v13H64z" fill="#f3ead0" /><path d="M66 156h30v1H66zM66 160h30v1H66z" fill="#8c8370" /><g shape-rendering="geometricPrecision"><circle cx="28" cy="189" r="6" fill="#14242c" /><circle cx="100" cy="189" r="6" fill="#14242c" /></g>
    <image href={house('house-plant.svg')} x="428" y="102" width="40" height="80" /><image href={house('house-water-cooler.svg')} x="376" y="96" width="42" height="84" />
    <image href="/assets/portraits/small/west-wing-operations-aide-neutral.webp" x="188" y="58" width="104" height="104" class="sharp" />
    {@render desk(150, 152, 180)}{@render phone(160, 141)}
    <!-- Lunch: a sandwich, an apple, and coffee -->
    <path d="M286 151h40v3h-40z" fill="#dfe8ee" /><path d="M289 146h16v5h-16z" fill="#d9a45b" /><path d="M289 148h16v1h-16z" fill="#5d8f4a" /><path d="M289 144h16v3h-16z" fill="#e8bb74" /><path d="M309 145h6v6h-6z" fill="#c0392f" /><path d="M311 143h2v2h-2z" fill="#4a6b33" /><path d="M318 142h7v9h-7z" fill="#fff9e6" /><path d="M318 144h7v3h-7z" fill="#8a5a38" />
    {@render papers(190, 146)}
  {:else}
    <image href={house('house-window.svg')} x="26" y="18" width="70" height="82" />
    <!-- Chalkboard about the meeting -->
    {@render frame(150, 18, 180, 84, '#24483f')}
    <g class="board" fill="#f4f0e0"><text x="240" y="35" text-anchor="middle" fill="#f0d98c">THE FINAL MEETING</text><path d="M166 39h148v1H166z" fill="#7fa091" /><text x="164" y="54">PRESIDENT LIKES THE BILL?</text><text x="172" y="65" fill="#a9d6b8">12 RIGHT · PICK AN ANSWER</text><text x="164" y="80">PRESIDENT NOT SURE?</text><text x="172" y="91" fill="#f2b8a0">6 RIGHT · TYPE IT · 30 SEC</text></g>
    <path d="M176 102h20v2h-20zM286 102h12v2h-12z" fill="#fff" />
    <image href={house('house-painting-capitol.svg')} x="372" y="24" width="74" height="74" />
    <!-- Bill lectern -->
    <path d="M42 150h52v6H42zM60 156h16v52H60zM46 208h44v7H46z" fill="#24140d" /><path d="M62 156h12v52H62z" fill="#7a4a2c" /><path d="M48 209h40v4H48z" fill="#a56f45" /><path d="M36 134l64 0 4 18H32z" fill="#24140d" /><path d="M38 136h60l3 14H35z" fill="#8a5a38" /><path d="M42 126h52v20H42z" fill="#d8b76b" /><path d="M44 128h48v16H44z" fill="#fff6d8" /><path d="M38 124h5v24h-5zM93 124h5v24h-5z" fill="#b98238" /><path d="M50 131h36v1H50zM50 135h30v1H50zM50 139h36v1H50z" fill="#8c8370" />
    <!-- The aide -->
    <svg x="126" y="88" width="84" height="84" viewBox="16 8 40 40"><image href="/assets/sprites/crowd/female-congresswoman-1-dark-walk.png" width="288" height="288" class="sharp" /></svg>
    <!-- Table with the Notebook -->
    <path d="M132 164h204v14H132z" fill="#24140d" /><path d="M134 166h200v9H134z" fill="#a56f45" /><path d="M134 166h200v2H134z" fill="#c98f5e" /><path d="M140 178h188v40H140z" fill="#24140d" /><path d="M142 178h184v38H142z" fill="#6b4128" /><path d="M148 183h52v28h-52zM208 183h52v28h-52zM268 183h52v28h-52z" fill="#7a4a2c" />
    <path d="M226 150h54v18h-54z" fill="#24140d" /><path d="M228 150h24v15h-24zM254 150h24v15h-24z" fill="#fff6d8" /><path d="M252 149h2v17h-2z" fill="#b3302f" /><path d="M231 153h17v1h-17zM231 156h14v1h-14zM231 159h17v1h-17zM257 153h17v1h-17zM257 156h12v1h-12z" fill="#8c8370" /><path d="M284 158h18v2h-18z" fill="#d6b15a" />
    <path d="M306 153h10v12h-10z" fill="#fff9e6" /><path d="M316 156h3v5h-3z" fill="#fff9e6" /><path d="M308 147h2v4h-2zM312 145h2v5h-2z" fill="#fff" opacity=".6" />
    <!-- Supply counter -->
    <image href={house('house-snack-bar.svg')} x="352" y="110" width="116" height="98" preserveAspectRatio="xMidYMax meet" />
  {/if}
</svg>

<style>
  .board { font: 700 7.500px 'Chivo Mono', monospace; white-space: pre; }
  .tiny { font: 700 5.500px 'Chivo Mono', monospace; }
  .sharp { image-rendering: pixelated; }
</style>
