<svelte:options namespace="svg" />

<!-- Lamps, pipes, and the reading rug in the Archives. -->
<defs><radialGradient id="archive-lamp"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient><clipPath id="archive-room"><rect x="25" y="25" width="1000" height="625" /></clipPath></defs>
<path d="M25 62h1000v10H25zM25 84h1000v5H25z" fill="#3b4a4c" /><path d="M25 62h1000v3H25z" fill="#6f8586" />
<image href="/assets/rotunda/library-rug.webp" x="120" y="545" width="230" height="140" preserveAspectRatio="none" />
{#each [225, 475, 725, 925] as x}<g><path d={`M${x - 3} 72h6v26h-6z`} fill="#24140d" /><path d={`M${x - 20} 98h40v14h-40z`} fill="#24140d" /><path d={`M${x - 16} 100h32v8h-32z`} fill="#b98238" /><path d={`M${x - 8} 112h16v8h-16z`} fill="#fff0b8" /><circle cx={x} cy="125" r="130" fill="url(#archive-lamp)" clip-path="url(#archive-room)" /></g>{/each}
<circle cx="900" cy="440" r="120" fill="url(#archive-lamp)" clip-path="url(#archive-room)" />
<rect x="25" y="175" width="1000" height="475" fill="#0d1a20" opacity=".16" />
