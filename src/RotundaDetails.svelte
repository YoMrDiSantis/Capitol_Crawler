<svelte:options namespace="svg" />

<!-- Floor and wall details drawn on top of the Rotunda's floor plan. -->
<defs>
  <radialGradient id="rot-glow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".45" /><stop offset="1" stop-color="#fff3c4" stop-opacity="0" /></radialGradient>
  <radialGradient id="rot-lamp"><stop offset="0" stop-color="#ffc766" stop-opacity=".5" /><stop offset="1" stop-color="#ffb347" stop-opacity="0" /></radialGradient>
  <clipPath id="rot-library-clip"><rect x="675" y="45" width="650" height="430" /></clipPath>
</defs>
<!-- Main hall: inlaid bands, the star medallion, and light from the dome. -->
<g fill="none" stroke-linejoin="miter">
  <path d="M765 625h470l195 195v260l-195 195H765L570 1080V820z" stroke="#3a6a5c" stroke-width="12" />
  <path d="M765 625h470l195 195v260l-195 195H765L570 1080V820z" stroke="#d8b76b" stroke-width="4" />
  <path d="M1000 640v125M1000 1135v125M585 950h230M1185 950h230M665 720l205 105M1335 720l-205 105M665 1180l205-105M1335 1180l-205-105" stroke="#c9ad6c" stroke-width="4" />
</g>
<image href="/assets/rotunda/medallion.webp" x="805" y="755" width="390" height="390" />
<circle cx="1000" cy="950" r="380" fill="url(#rot-glow)" />

<!-- Library: the shelf wall, the rug, and candlelight. -->
<image href="/assets/rotunda/library-wall.png" x="675" y="45" width="650" height="131" preserveAspectRatio="none" />
<rect x="675" y="175" width="650" height="16" fill="#1d0f08" opacity=".4" />
<image href="/assets/rotunda/library-rug.webp" x="876" y="233" width="248" height="225" />
<g clip-path="url(#rot-library-clip)"><circle cx="692" cy="95" r="170" fill="url(#rot-lamp)" /><circle cx="1308" cy="95" r="170" fill="url(#rot-lamp)" /><circle cx="945" cy="300" r="190" fill="url(#rot-lamp)" /></g>

<!-- Wings: a carpet runner to each door, blue-green to match the hall. -->
<g fill="#315b62" stroke="#d8b76b" stroke-width="6"><path d="M163 778h74v134h308v76H163z" /><path d="M1837 778h-74v134h-308v76h382z" /></g>
<image href="/assets/rotunda/plaque.png" x="330" y="672" width="90" height="90" /><image href="/assets/rotunda/plaque.png" x="1580" y="672" width="90" height="90" />
<image href="/assets/house/house-window.svg" x="38" y="678" width="64" height="76" /><image href="/assets/house/house-window.svg" x="1898" y="678" width="64" height="76" />

<!-- Portico: the columns and garden path out to D.C. -->
<path d="M960 1330h80v230h-80z" fill="#315b62" stroke="#d8b76b" stroke-width="6" />
<image href="/assets/rotunda/dc-threshold.webp" x="885" y="1535" width="230" height="265" />
