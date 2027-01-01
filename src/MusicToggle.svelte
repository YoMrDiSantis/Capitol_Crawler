<script lang="ts">
  import { onMount } from 'svelte';
  import { createMusic, musicWanted } from './music';

  let on = $state(musicWanted());
  let music: ReturnType<typeof createMusic> | undefined;
  onMount(() => { music = createMusic(); return () => music?.stop(); });
  function toggle(event: MouseEvent) {
    on = !on;
    music?.set(on);
    // Keeps Enter and E for the map instead of pressing this button again.
    (event.currentTarget as HTMLElement).blur();
  }
</script>

<button class="music" class:off={!on} aria-pressed={on} aria-label="Background music" title={on ? 'Turn music off' : 'Turn music on'} onclick={toggle}>
  <svg viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 2h9v9h-1v1h-3v-1H9V9h1V8h2V5H7v7H6v1H3v-1H2v-2h1V9h2z" fill="currentColor" />{#if !on}<path d="M1 1h2v2h2v2h2v2h2v2h2v2h2v2h2v2h-2v-1h-2v-2H9v-2H7V9H5V7H3V5H1z" fill="#d75c69" />{/if}</svg>
</button>

<style>
  .music { position: fixed; z-index: 140; left: 12px; bottom: 12px; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; color: #f6e8bd; border: 3px solid #e2bf70; background: rgba(22, 57, 65, .92); box-shadow: 3px 4px 0 rgba(11, 30, 38, .35); cursor: pointer; }
  .music.off { color: #9fb0b2; border-color: #8c8468; }
  .music:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
</style>
