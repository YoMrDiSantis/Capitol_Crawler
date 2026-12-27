<svelte:options namespace="svg" />

<script lang="ts">
  const left = 475; const right = 2225;
  const lights = [600, 900, 1200, 1500, 1800, 2100];
</script>

{#snippet track(top: number)}
  <rect x={left} y={top} width={right - left} height="150" fill="#1b2427" />
  <rect x={left} y={top} width={right - left} height="150" fill="url(#subway-ballast)" />
  {#each [top + 48, top + 104] as rail}<rect x={left} y={rail} width={right - left} height="9" fill="#5b6a6e" /><rect x={left} y={rail} width={right - left} height="3" fill="#c3ced0" />{/each}
{/snippet}
{#snippet tunnels(top: number)}
  <rect x={left} y={top} width="90" height="150" fill="url(#subway-dark-west)" /><rect x={right - 90} y={top} width="90" height="150" fill="url(#subway-dark-east)" />
{/snippet}

<!-- The Capitol Subway: tiled wall, two tracks, and the platform between them. -->
<defs>
  <pattern id="subway-ballast" width="50" height="150" patternUnits="userSpaceOnUse" patternTransform="translate(0 0)"><path d="M10 18h22v114H10z" fill="#4a3426" /><path d="M10 18h22v5H10z" fill="#6b4c38" /><path d="M38 12h5v4h-5zM2 40h4v4H2zM40 70h5v5h-5zM3 96h4v4H3zM38 124h5v4h-5zM42 142h4v4h-4zM18 140h5v4h-5zM20 6h4v4h-4z" fill="#4c5a5d" /></pattern>
  <linearGradient id="subway-dark-west"><stop offset="0" stop-color="#05090b" /><stop offset="1" stop-color="#05090b" stop-opacity="0" /></linearGradient>
  <linearGradient id="subway-dark-east"><stop offset="0" stop-color="#05090b" stop-opacity="0" /><stop offset="1" stop-color="#05090b" /></linearGradient>
  <radialGradient id="subway-light"><stop offset="0" stop-color="#fffbe0" stop-opacity=".5" /><stop offset="1" stop-color="#fffbe0" stop-opacity="0" /></radialGradient>
  <clipPath id="subway-north"><rect x={left} y="60" width={right - left} height="315" /></clipPath>
  <clipPath id="subway-platform"><rect x={left} y="225" width={right - left} height="600" /></clipPath>
  <clipPath id="subway-south"><rect x={left} y="675" width={right - left} height="150" /></clipPath>
</defs>

<path d="M467 391V40h1766v801H467V659" fill="none" stroke="#2d4c54" stroke-width="16" />
<rect x={left} y="48" width={right - left} height="177" fill="url(#wall-tile)" />
<rect x={left} y="48" width={right - left} height="16" fill="#17323c" />
<path d={`M${left} 82h${right - left}v12H${left}zM${left} 196h${right - left}v12H${left}z`} fill="#1f4f93" /><path d={`M${left} 94h${right - left}v4H${left}zM${left} 192h${right - left}v4H${left}z`} fill="#d8b76b" />
{#each [760, 1360, 1960] as x}
  <g font-family="'Chivo Mono', monospace" font-weight="800" text-anchor="middle"><rect x={x - 130} y="108" width="260" height="74" fill="#17323c" /><rect x={x - 124} y="114" width="248" height="62" fill="#1f3f73" /><rect x={x - 124} y="114" width="248" height="5" fill="#d8b76b" /><text {x} y="147" fill="#fff" font-size="27" letter-spacing="3">U.S. CAPITOL</text><text {x} y="167" fill="#f0d98c" font-size="12" letter-spacing="3">SENATE SIDE</text></g>
{/each}
{#each [[1035, '#7b2327', 'VOTE'], [1110, '#2f656c', 'READ THE BILL'], [1640, '#b98238', 'ASK A SENATOR'], [1715, '#1f3f73', 'WE THE PEOPLE']] as [x, color, words]}
  <g font-family="'Pixelify Sans', sans-serif" font-weight="700" text-anchor="middle"><rect x={Number(x) - 29} y="104" width="58" height="84" fill="#17323c" /><rect x={Number(x) - 25} y="108" width="50" height="76" fill={String(color)} /><path d={`M${x} 114l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z`} fill="#f4e6b8" />{#each String(words).split(' ') as word, line}<text {x} y={157 + line * 11} fill="#fff" font-size="10">{word}</text>{/each}</g>
{/each}

{@render track(225)}
<g clip-path="url(#subway-north)"><image class="train north" href="/assets/subway/train.svg" x="650" y="222" width="1068" height="148" /></g>
{@render tunnels(225)}
{@render track(675)}
<g clip-path="url(#subway-south)"><image class="train south" href="/assets/subway/train.svg" x="900" y="680" width="1068" height="140" preserveAspectRatio="none" /></g>
{@render tunnels(675)}

<!-- Raised yellow warning strips at both platform edges. -->
{#each [375, 659] as y}<rect x={left} {y} width={right - left} height="16" fill="#e8b932" /><path d={`M${left} ${y + 5}h${right - left}M${left} ${y + 11}h${right - left}`} stroke="#b98a14" stroke-width="3" stroke-dasharray="4 6" />{/each}
<rect x={left} y="391" width={right - left} height="4" fill="#7c8784" /><rect x={left} y="655" width={right - left} height="4" fill="#7c8784" />
{#each lights as x}<g><rect x={x - 60} y="64" width="120" height="10" fill="#fffbe0" /><rect x={x - 60} y="74" width="120" height="3" fill="#9aa6a8" /><ellipse cx={x} cy="430" rx="210" ry="120" fill="url(#subway-light)" clip-path="url(#subway-platform)" /></g>{/each}

<!-- Way out, on the concourse floor. -->
<path d="M63 178h74v252H63z" fill="#1f3f73" stroke="#d8b76b" stroke-width="6" /><path d="M100 196l24 30h-14v40H90v-40H76z" fill="#f4e6b8" />

<style>
  .train { transform: translateX(0); }
  .north { animation: arrive-north 18s cubic-bezier(.3, 0, .4, 1) infinite; }
  .south { animation: arrive-south 23s cubic-bezier(.3, 0, .4, 1) infinite; }
  @keyframes arrive-north { 0% { transform: translateX(1700px); } 20%, 72% { transform: translateX(0); } 92%, 100% { transform: translateX(-1800px); } }
  @keyframes arrive-south { 0%, 14% { transform: translateX(-2000px); } 36%, 78% { transform: translateX(0); } 98%, 100% { transform: translateX(1500px); } }
  @media (prefers-reduced-motion: reduce) { .train { animation: none; } }
</style>
