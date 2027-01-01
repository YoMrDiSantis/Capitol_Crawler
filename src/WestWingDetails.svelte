<svelte:options namespace="svg" />

<!-- Carpet runners, rugs, the seal, and wall lamps for the West Wing's floor plan. -->
<defs>
  <radialGradient id="west-wing-glow"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".5" /><stop offset="1" stop-color="#ffe9b0" stop-opacity="0" /></radialGradient>
  <clipPath id="west-wing-rooms"><path d="M775 90h850v435H775zM75 550h2250v375H75zM775 1005h850v420H775zM75 1005h600v420H75zM1725 1005h600v420h-600z" /></clipPath>
</defs>
<g fill="#7a1f25" stroke="#d8b76b" stroke-width="6">
  <path d="M128 760h2144v80H128z" /><path d="M1162 250h76v510h-76zM1162 840h76v685h-76z" />
  {#each [350, 750, 1650, 2050] as x}<path d={`M${x - 38} 678h76v82h-76z`} />{/each}
</g>
<path d="M131 766h2138v68H131zM1168 700h64v200h-64z" fill="#7a1f25" />
{#each Array(43) as _, index}<path d={`M${150 + index * 50} 793l7 7-7 7-7-7z`} fill="#c39a50" />{/each}
<!-- The seal on the lobby floor. -->
<g transform="translate(1200 1245)"><circle r="104" fill="#d8b76b" /><circle r="97" fill="#1f3f73" /><circle r="72" fill="#d8b76b" /><circle r="68" fill="#f4e6b8" />
  <path d="M-42 26v-34h12v-14h60v14h12v34z" fill="#fff" stroke="#8c7440" stroke-width="3" /><path d="M-22-22L0-42l22 20z" fill="#fff" stroke="#8c7440" stroke-width="3" /><path d="M-16-18v40M-5-18v40M5-18v40M16-18v40" stroke="#b9ac86" stroke-width="4" /><path d="M-46 26h92v7h-92z" fill="#8c7440" />
  {#each Array(16) as _, index}<path transform={`rotate(${index * 22.5}) translate(0 -85)`} d="M0-7l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#f4e6b8" />{/each}
</g>
<image href="/assets/rotunda/library-rug.webp" x="130" y="1175" width="250" height="180" preserveAspectRatio="none" /><image href="/assets/rotunda/library-rug.webp" x="2025" y="1175" width="250" height="180" preserveAspectRatio="none" />
<g clip-path="url(#west-wing-rooms)">
  {#each [[475, 610], [875, 610], [1525, 610], [1925, 610], [1000, 165], [1400, 165]] as [x, y]}
    <circle cx={x} cy={y} r="80" fill="url(#west-wing-glow)" /><path d={`M${x - 3} ${y}h6v22h-6z`} fill="#8c7440" /><path d={`M${x - 9} ${y - 16}h18v18h-18z`} fill="#fff3c4" /><path d={`M${x - 11} ${y}h22v4h-22z`} fill="#d6a63c" />
  {/each}
  <circle cx="250" cy="1190" r="150" fill="url(#west-wing-glow)" /><circle cx="2150" cy="1190" r="150" fill="url(#west-wing-glow)" /><circle cx="1200" cy="300" r="260" fill="url(#west-wing-glow)" opacity=".6" />
</g>
