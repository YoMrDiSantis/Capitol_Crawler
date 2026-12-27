<svelte:options namespace="svg" />

<!-- Floor and wall details for the Senate chamber's floor plan. -->
<defs><radialGradient id="senate-glow"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".34" /><stop offset="1" stop-color="#ffe9b0" stop-opacity="0" /></radialGradient></defs>
<!-- Gold bands follow the arcs of desks. -->
<g fill="none" stroke="#d8b76b" stroke-width="4" opacity=".55">
  {#each [7.75, 10.25, 12.75, 15.25] as radius}<path d={`M${1400 - radius * 50} 400A${radius * 50} ${radius * 50} 0 0 0 ${1400 + radius * 50} 400`} />{/each}
</g>
<!-- Drapes behind the rostrum. -->
<g><rect x="1100" y="82" width="600" height="138" fill="#6b1f26" /><path d="M1100 82h600v22h-600z" fill="#8d2b33" />{#each Array(20) as _, index}<path d={`M${1100 + index * 30} 104h9v116h-9z`} fill="#4f141b" />{/each}<path d="M1100 104h600v5h-600z" fill="#d8b76b" /></g>
<g transform="translate(1400 128)"><circle r="40" fill="#24140d" /><circle r="36" fill="#d8b76b" /><circle r="29" fill="#1f3f73" /><path d="M0-22l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z" fill="#f4e6b8" /></g>
<ellipse cx="1400" cy="560" rx="620" ry="420" fill="url(#senate-glow)" />
<!-- Carpet runners from each lobby. -->
<g fill="#6b1f26" stroke="#d8b76b" stroke-width="6"><path d="M63 578h74v184h288v76H63z" /><path d="M2737 578h-74v184h-288v76h362z" /><path d="M1362 1390h76v440h-76z" /><path d="M1438 1612h324v-84h76v160h-400z" /></g>
