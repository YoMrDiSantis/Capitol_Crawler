<script lang="ts">
  import type { Snippet } from 'svelte';
  import { roomOutline, type Plan } from './floor-plan';
  let { plan, details }: { plan: Plan; details?: Snippet } = $props();
  const graphics = '/assets/modern-interiors/Rotunda%20Graphics';
</script>

<!-- Every outline is drawn before any floor, so rooms that touch open into each other. -->
<svg viewBox={`0 0 ${plan.width} ${plan.height}`} width={plan.width} height={plan.height} aria-hidden="true">
  <defs>
    <pattern id="floor-marble" width="220" height="220" patternUnits="userSpaceOnUse"><image href="/assets/rotunda/marble.png" width="220" height="220" /></pattern>
    <pattern id="floor-wood" width="192" height="192" patternUnits="userSpaceOnUse"><image href={`${graphics}/Wood%20Floor%20Tile.png`} width="192" height="192" /><rect width="192" height="192" fill="#3c1f0f" opacity=".32" /></pattern>
    <pattern id="floor-carpet" width="192" height="192" patternUnits="userSpaceOnUse"><image href="/assets/house/caucus-carpet-blue.png" width="192" height="192" /><image href="/assets/house/house-carpet-stars.svg" width="192" height="192" /></pattern>
    <pattern id="floor-stone" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#8d8a80" /><path d="M2 2h46v46H2zM52 52h46v46H52z" fill="#a19d91" /><path d="M52 2h46v46H52zM2 52h46v46H2z" fill="#979387" /><path d="M8 10h10v3H8zM70 20h12v3H70zM20 76h9v3h-9zM76 82h12v3H76z" fill="#857f73" /></pattern>
    <pattern id="floor-terrazzo" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#a9afab" /><path d="M2 2h96v96H2z" fill="#c3c8c2" /><path d="M10 14h5v4h-5zM34 8h4v4h-4zM62 22h5v4h-5zM84 12h4v5h-4zM22 44h4v4h-4zM48 52h5v4h-5zM78 46h5v4h-5zM12 74h5v4h-5zM40 84h4v4h-4zM68 76h5v5h-5zM88 86h4v4h-4z" fill="#8f9a98" /><path d="M24 24h4v4h-4zM50 34h4v4h-4zM90 32h4v4h-4zM34 64h4v4h-4zM60 92h5v3h-5zM6 52h4v4H6z" fill="#b98d6a" /></pattern>
    <pattern id="wall-cream" width="50" height="400" patternUnits="userSpaceOnUse"><rect width="50" height="400" fill="#e7dcbc" /><rect width="7" height="400" fill="#f8f0d6" /><rect x="7" width="3" height="400" fill="#b7a67c" /><rect x="47" width="3" height="400" fill="#cdbd92" /></pattern>
    <pattern id="wall-brick" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#4b2c22" /><path d="M0 2h56v16H0zM0 22h26v16H0zM30 22h30v16H30z" fill="#87503a" /><path d="M0 2h56v4H0zM0 22h26v4H0zM30 22h30v4H30z" fill="#9c6248" /></pattern>
    <pattern id="wall-tile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#b3bdb8" /><path d="M0 1h38v18H0zM0 21h18v18H0zM20 21h20v18H20z" fill="#eef1e6" /><path d="M0 1h38v3H0zM0 21h18v3H0zM20 21h20v3H20z" fill="#fff" /></pattern>
  </defs>
  {#each plan.rooms as room (room.id)}<polygon points={roomOutline(room, room.wall)} fill="#2d4c54" stroke="#2d4c54" stroke-width="32" />{/each}
  {#each plan.rooms as room (room.id)}<polygon points={roomOutline(room, room.wall)} fill="#d8b76b" stroke="#d8b76b" stroke-width="10" />{/each}
  {#each plan.rooms.filter((room) => room.wall) as room (room.id)}<polygon points={roomOutline(room, room.wall)} fill={`url(#wall-${plan.walls})`} />{/each}
  {#each plan.rooms as room (room.id)}<polygon points={roomOutline(room)} fill="#2d4c54" stroke="#2d4c54" stroke-width="28" />{/each}
  {#each plan.rooms as room (room.id)}<polygon points={roomOutline(room)} fill="#d8b76b" stroke="#d8b76b" stroke-width="10" />{/each}
  {#each plan.rooms as room (room.id)}<polygon points={roomOutline(room)} fill={`url(#floor-${room.floor})`} />{/each}
  {@render details?.()}
</svg>
