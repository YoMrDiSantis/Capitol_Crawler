<script lang="ts">
  // Reporters seen from behind: x, y, and sprite.
  const seats = Array.from({ length: 7 }, (_, index) => 96 + index * 48);
  const backSeats = Array.from({ length: 7 }, (_, index) => 72 + index * 56);
  const front: [number, string][] = [[1, 'female-congresswoman-2-dark'], [5, 'male-congressman-1-light']];
  const back: [number, string][] = [[0, 'male-congressman-2-tan'], [3, 'female-congresswoman-1-medium'], [6, 'female-congresswoman-2-light']];
</script>

{#snippet reporter(x: number, y: number, size: number, sprite: string)}
  <svg x={x - size / 2} {y} width={size} height={size} viewBox="16 224 40 40"><image href={`/assets/sprites/crowd/${sprite}-walk.png`} width="288" height="288" style="image-rendering:pixelated" /></svg>
{/snippet}
{#snippet chair(x: number, y: number, w: number)}
  <rect x={x - w / 2} {y} width={w} height={w * .8} fill="#0f1c33" /><rect x={x - w / 2 + 1} y={y + 1} width={w - 2} height={w * .8 - 2} fill="#274f8f" /><rect x={x - w / 2 + 1} y={y + 1} width={w - 2} height="2" fill="#5580bf" /><rect x={x - w / 2 + 4} y={y + 6} width={w - 8} height={w * .45} fill="#1f4177" />
{/snippet}
{#snippet screen(x: number)}
  <rect {x} y="34" width="60" height="38" fill="#0d1418" /><rect x={x + 2} y="36" width="56" height="34" fill="#1f4f93" /><rect x={x + 2} y="58" width="56" height="9" fill="#b3302f" /><rect x={x + 6} y="61" width="34" height="3" fill="#f4f0e0" /><path d={`M${x + 20} 56v-9h4v-3h12v3h4v9z`} fill="#f4f0e0" /><path d={`M${x + 27} 44l3-5 3 5z`} fill="#d6b15a" />
{/snippet}

<svg viewBox="0 0 480 272" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
  <defs>
    <pattern id="press-curtain" width="14" height="140" patternUnits="userSpaceOnUse"><rect width="14" height="140" fill="#1e4584" /><rect width="4" height="140" fill="#173564" /><rect x="4" width="2" height="140" fill="#2f62ab" /><rect x="10" width="2" height="140" fill="#2a57a0" /></pattern>
    <pattern id="press-carpet" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#2b4d85" /><path d="M0 8h2V7h2V6h2V5h2V4h2V3h2V2h2v1h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v-1h-2v-1H8v-1H6v-1H4V9H0z" fill="#355b97" /><path d="M11 7h2v2h-2z" fill="#b78f4c" /></pattern>
  </defs>
  <rect width="480" height="272" fill="#e3cfa0" /><rect width="480" height="12" fill="#4a2c1b" /><rect y="10" width="480" height="3" fill="#a56f45" />
  <path d="M60 13h2v90h-2zM418 13h2v90h-2z" fill="#c4a873" />
  <rect y="100" width="480" height="50" fill="#5b3420" /><rect y="100" width="480" height="4" fill="#a56f45" />{#each [6, 44, 82, 364, 402, 440] as x}<rect {x} y="109" width="32" height="32" fill="#3c2115" /><rect x={x + 2} y="111" width="28" height="28" fill="#6b4128" />{/each}
  <rect x="116" y="13" width="248" height="152" fill="url(#press-curtain)" /><rect x="112" y="13" width="5" height="152" fill="#f0e3bd" /><rect x="363" y="13" width="5" height="152" fill="#f0e3bd" />
  <g shape-rendering="geometricPrecision"><ellipse cx="240" cy="38" rx="58" ry="20" fill="#d6b15a" /><ellipse cx="240" cy="38" rx="55" ry="17.5" fill="#f4f0e0" /><text x="240" y="37" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="9" fill="#1f3f73">THE WHITE HOUSE</text><text x="240" y="47" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" letter-spacing="1.5" fill="#1f3f73">WASHINGTON</text></g>
  {@render screen(26)}{@render screen(394)}
  <image href="/assets/house/house-flag.svg" x="140" y="72" width="48" height="96" /><image href="/assets/house/house-flag.svg" x="292" y="72" width="48" height="96" />
  <rect y="150" width="480" height="122" fill="url(#press-carpet)" /><rect y="150" width="480" height="4" fill="#142849" opacity=".5" />
  <path d="M104 164h272v16H104z" fill="#24140d" /><path d="M106 165h268v7H106z" fill="#355b97" /><path d="M106 172h268v6H106z" fill="#6b4128" /><path d="M106 172h268v1H106z" fill="#d6b15a" />
  <!-- Mr. Mendoza at the lectern -->
  <image href="/assets/portraits/small/abner-mendoza-neutral.webp" x="194" y="58" width="92" height="92" style="image-rendering:pixelated" />
  <path d="M206 124h68v50h-68z" fill="#24140d" /><path d="M202 118h76v10h-76z" fill="#24140d" /><path d="M204 120h72v6h-72z" fill="#a56f45" /><path d="M204 120h72v2h-72z" fill="#c98f5e" /><path d="M208 128h64v44h-64z" fill="#6b4128" /><path d="M212 132h56v36h-56z" fill="#7a4a2c" />
  <g shape-rendering="geometricPrecision"><circle cx="240" cy="150" r="15" fill="#d6b15a" /><circle cx="240" cy="150" r="12.5" fill="#1f3f73" /><path d="M233 154v-5h2v-2h10v2h2v5z" fill="#f4f0e0" /><path d="M238 147l2-4 2 4z" fill="#f4f0e0" /></g>
  <path d="M226 106h3v13h-3zM251 106h3v13h-3z" fill="#0d1418" /><path d="M224 101h7v7h-7zM249 101h7v7h-7z" fill="#2a3a42" />
  <!-- TV camera -->
  <path d="M47 158l-14 44h4l12-38 3 38h4l3-38 12 38h4l-14-44z" fill="#14242c" /><path d="M36 134h34v24H36z" fill="#0d1418" /><path d="M38 136h30v20H38z" fill="#3b4a4c" /><path d="M70 138h14v14H70z" fill="#0d1418" /><path d="M80 140h4v10h-4z" fill="#6ea5b5" /><path d="M42 128h18v6H42z" fill="#0d1418" /><path d="M60 139h4v4h-4z" fill="#d8443c" />
  <!-- Press seats -->
  {#each front as [seat, sprite]}{@render reporter(seats[seat], 174, 42, sprite)}{/each}
  {#each seats as x}{@render chair(x, 200, 36)}{/each}
  {#each back as [seat, sprite]}{@render reporter(backSeats[seat], 200, 50, sprite)}{/each}
  {#each backSeats as x}{@render chair(x, 236, 46)}{/each}
</svg>
