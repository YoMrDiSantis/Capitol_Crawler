<script lang="ts">
  import type { Snippet } from 'svelte';
  /** A point-and-click room. Hotspot positions are percentages of the picture. */
  type Hotspot = { id: string; label: string; left: number; top: number; width: number; height: number; run: () => void; done?: boolean; disabled?: boolean; tag?: 'above' | 'below' | 'inside' };
  let { eyebrow, title, accent, status = '', back, onback, label, hotspots, picture, returnLabel, onreturn, children }: {
    eyebrow: string; title: string; accent: string; status?: string; back?: string; onback?: () => void; label: string; hotspots: Hotspot[]; picture: Snippet; returnLabel?: string; onreturn?: () => void; children?: Snippet;
  } = $props();
</script>

<main class="abbonizio-office">
  <header>
    {#if back}<button onclick={onback}>{back}</button>{:else}<span></span>{/if}
    <div><p>{eyebrow}</p><h1>{title} <span>{accent}</span></h1></div>
    <b>{status}</b>
  </header>
  <section class="abbonizio-room scene" aria-label={label}>
    {@render picture()}
    {#each hotspots as spot (spot.id)}
      <button class={`spot ${spot.tag ?? 'below'}`} class:done={spot.done} disabled={spot.disabled} style={`left:${spot.left}%;top:${spot.top}%;width:${spot.width}%;height:${spot.height}%`} onclick={spot.run}><span>{spot.done ? '✓ ' : ''}{spot.label}</span></button>
    {/each}
    {#if returnLabel}<button class="room-return" onclick={onreturn}>{returnLabel}</button>{/if}
  </section>
  {@render children?.()}
</main>

<style>
  .scene :global(> svg) { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
  .scene { container-type: inline-size; }
  .spot { position: absolute; z-index: 2; padding: 0; border: 4px solid transparent; border-radius: 4px; background: transparent; cursor: pointer; }
  .spot span { position: absolute; left: 50%; z-index: 1; width: max-content; padding: 4px 7px; transform: translateX(-50%); color: #f6e6bc; border: 3px solid #3a2a1e; background: #345e5b; font: 700 clamp(.42rem, 1.25cqw, .72rem)/1.2 'Pixelify Sans', sans-serif; letter-spacing: .04em; white-space: nowrap; }
  .above span { bottom: calc(100% - 2px); }
  .below span { top: calc(100% - 2px); }
  .inside span { bottom: 4%; }
  .spot:not(:disabled):hover, .spot:focus-visible { border-color: #f0cd76; background: rgba(240, 205, 118, .16); outline: none; }
  .spot:not(:disabled):hover span, .spot:focus-visible span { z-index: 3; color: #3a2a1e; background: #f0cd76; }
  .spot:disabled { cursor: default; }
  .spot.done span { background: #4d6b3c; }
  .spot:disabled:not(.done) span { opacity: .6; }
  .scene .room-return { font-size: clamp(.42rem, 1.2cqw, .66rem); }
</style>
