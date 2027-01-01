<script lang="ts">
  import type { Snippet } from 'svelte';

  // A face beside whatever that person is saying. `face` is a file name in /assets/portraits.
  let { face, name, ghost = false, children }: { face: string; name: string; ghost?: boolean; children: Snippet } = $props();
</script>

<div class="speaker-row">
  <img class:ghost src={`/assets/portraits/small/${face}.webp`} alt={`${name} portrait`} />
  <div>{@render children()}</div>
</div>

<style>
  .speaker-row { display: flex; align-items: flex-start; gap: 18px; text-align: left; }
  .speaker-row > div { flex: 1; min-width: 0; }
  img { flex: none; width: 104px; height: 104px; object-fit: cover; border: 4px solid #3a2a1e; background: #b9d0d6; }
  img.ghost { border-color: #8fb4c9; background: #14273c; box-shadow: 0 0 18px rgba(160, 210, 235, .55); }
  @media (max-width: 600px) { .speaker-row { gap: 12px; } img { width: 72px; height: 72px; } }
</style>
