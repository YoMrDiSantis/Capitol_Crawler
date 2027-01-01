<svelte:options namespace="svg" />

<!-- The presidential rug, Sutton's drawings, and the light around the Campaign Ledger. -->
<defs><radialGradient id="ledger-glow"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85" /><stop offset="1" stop-color="#ffe9a0" stop-opacity="0" /></radialGradient></defs>
<ellipse cx="600" cy="560" rx="405" ry="208" fill="#3c1f0f" opacity=".35" />
<ellipse cx="600" cy="552" rx="405" ry="208" fill="#a3262b" />
<ellipse cx="600" cy="552" rx="398" ry="201" fill="#e8d5a0" />
<ellipse cx="600" cy="552" rx="380" ry="186" fill="none" stroke="#c39a50" stroke-width="9" stroke-dasharray="14 12" />
<ellipse cx="600" cy="552" rx="366" ry="174" fill="#a3262b" />
<ellipse cx="600" cy="552" rx="361" ry="169" fill="#1f3f73" />
<ellipse cx="600" cy="552" rx="330" ry="146" fill="none" stroke="#e8d5a0" stroke-width="4" />
<g transform="translate(600 575)">
  <circle r="112" fill="#d8b76b" /><circle r="105" fill="#234a86" /><circle r="79" fill="#d8b76b" /><circle r="75" fill="#f4e6b8" />
  {#each Array(20) as _, index}<path transform={`rotate(${index * 18}) translate(0 -92)`} d="M0-7l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#f4e6b8" />{/each}
  <path d="M-8-20C-30-46-52-46-62-38c6 2 8 5 9 8-5-1-8 0-10 2 7 1 10 5 12 9-4-1-7 0-9 2 8 2 16 12 32 16zM8-20C30-46 52-46 62-38c-6 2-8 5-9 8 5-1 8 0 10 2-7 1-10 5-12 9 4-1 7 0 9 2-8 2-16 12-32 16z" fill="#7a4a22" />
  <path d="M-14-22h28l-4 46-10 14-10-14z" fill="#7a4a22" /><path d="M-9-38q9-12 18 0l5 4-6 4v12H-9z" fill="#fff" /><path d="M14-34l8 3-8 3z" fill="#d6a63c" />
  <path d="M-13-16h26v22L0 18-13 6z" fill="#f4efe4" /><path d="M-13-16h26v8h-26z" fill="#1f3f73" /><path d="M-10-8h4V9l-4-3zM-2-8h4v24l-2 2-2-2zM6-8h4V6L6 9z" fill="#b3282d" />
  <path d="M-10 24L-46 44M-22 31l-8-4M-32 36l-8-4M-28 35l-2 8" stroke="#3f7f47" stroke-width="5" fill="none" /><path d="M10 24l36 20M12 20l38 14M8 28l28 24" stroke="#8c8468" stroke-width="3" fill="none" />
</g>
<g><path d="M893 644l34-8 8 26-35 8zM938 668l30 3-3 25-31-3z" fill="#fffaec" stroke="#8c8468" stroke-width="2" /><path d="M902 660q7-14 15-4t12-8" fill="none" stroke="#c46e9e" stroke-width="3" /><path d="M943 688l8-9 8 10z" fill="#e0b13c" /><path d="M880 682l16 5M886 696l15-4M920 690l6 14" stroke-width="5" stroke="#3f7f47" /><path d="M886 696l15-4" stroke-width="5" stroke="#b3282d" /></g>
<ellipse cx="950" cy="400" rx="105" ry="72" fill="url(#ledger-glow)" />
