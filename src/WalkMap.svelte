<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import PlanFloor from './PlanFloor.svelte';
  import { facingFor, facingSteps, tile, tilesFrom, type Cell, type Person, type Plan, type Point, type Walker } from './floor-plan';

  let { plan, label, player = $bindable(), points, people: cast = [], walkers = [], details, playerName = '', playerPresentation, playerSkinTone, playerParty, paused = false, canWalk = true, focus, onstep }: {
    plan: Plan;
    label: string;
    player: Cell;
    points: Point[];
    people?: Person[];
    walkers?: Walker[];
    /** SVG drawn on top of the floor and walls. */
    details?: Snippet;
    playerName?: string;
    playerPresentation: 'female' | 'male';
    playerSkinTone: string;
    playerParty: 'D' | 'R';
    /** True while a dialog is open. */
    paused?: boolean;
    canWalk?: boolean;
    /** The camera follows the player unless this names another tile. */
    focus?: Cell;
    onstep?: () => void;
  } = $props();

  const skinSprite: Record<string, string> = { '#f4d1b3': 'light', '#d8a57c': 'medium', '#ad7653': 'tan', '#754a35': 'brown', '#4c3029': 'dark' };
  let playerSprite = $derived(`${playerPresentation === 'male' ? 'male-congressman' : 'female-congresswoman'}-${playerParty === 'D' ? 1 : 2}-${skinSprite[playerSkinTone] ?? 'medium'}`);
  let facing = $state(3);
  let steps = $state(0);
  let walkerStep = $state(0);
  let viewWidth = $state(1000);
  let viewHeight = $state(720);

  // Where each wandering person is on their route. They begin at its last tile, which is their first stop.
  let strolled = $state<Record<string, { at: number; facing: number; walking: boolean }>>({});
  const people = $derived<Person[]>(cast.map((person) => {
    if (!person.route) return person;
    const spot = strolled[person.id];
    return { ...person, cell: person.route[spot?.at ?? person.route.length - 1], facing: spot?.facing ?? 0, walking: spot?.walking ?? false };
  }));
  function stroll() {
    for (const person of people) {
      if (!person.route) continue;
      const at = strolled[person.id]?.at ?? person.route.length - 1;
      const next = person.route[(at + 1) % person.route.length];
      const meeting = tilesFrom(person.cell, player.col, player.row) <= 1;
      const taken = [player, ...people.filter((other) => other.id !== person.id).map((other) => other.cell)].some((cell) => cell.col === next.col && cell.row === next.row);
      const moves = !meeting && !taken && (next.col !== person.cell.col || next.row !== person.cell.row);
      strolled[person.id] = {
        at: meeting || taken ? at : (at + 1) % person.route.length,
        facing: meeting ? facingFor(person.cell, player) : moves ? facingFor(person.cell, next) : person.facing ?? 0,
        walking: moves
      };
    }
  }

  const usable = $derived<Point[]>([
    ...points,
    ...people.filter((person) => !person.disabled).map((person) => ({ id: person.id, label: person.prompt ?? `TALK TO ${person.name.toUpperCase()}`, target: person.cell, run: person.run }))
  ]);
  // The thing the player faces comes first, then the closest thing within one tile.
  let nearby = $derived.by(() => {
    const ahead = { col: player.col + facingSteps[facing].col, row: player.row + facingSteps[facing].row };
    const score = (point: Point) => tilesFrom(point.target, ahead.col, ahead.row) === 0 ? 0
      : facingSteps.some((side) => tilesFrom(point.target, player.col + side.col, player.row + side.row) === 0) ? 1 : 2;
    return usable.filter((point) => tilesFrom(point.target, player.col, player.row) <= 1).sort((a, b) => score(a) - score(b))[0];
  });
  const signs = $derived(points.flatMap((point) => {
    const prop = plan.props.find((item) => item.id === point.id);
    const spot = point.sign ?? (prop && { x: prop.x, y: prop.base - prop.height - 14 });
    return spot ? [{ ...point, spot }] : [];
  }));
  const lockedIds = $derived(new Set(points.filter((point) => point.locked).map((point) => point.id)));
  const strollers = $derived(walkers.map(({ sprite, route }) => {
    const cell = route[walkerStep % route.length];
    const before = route[(walkerStep + route.length - 1) % route.length];
    const moving = cell.col !== before.col || cell.row !== before.row;
    return { sprite, cell, moving, facing: moving ? facingFor(before, cell) : 0 };
  }));

  const cameraOffset = (view: number, map: number, at: number) => view >= map ? (view - map) / 2 : Math.max(view - map, Math.min(0, view / 2 - at));
  let cameraX = $derived(cameraOffset(viewWidth, plan.width, (focus ?? player).col * tile));
  let cameraY = $derived(cameraOffset(viewHeight, plan.height, (focus ?? player).row * tile));
  // The feet decide who stands in front, so people pass behind and before furniture correctly.
  const figure = (cell: Cell, row: number, sprite: string, frame = 0) => `left:${cell.col * tile}px;top:${cell.row * tile}px;z-index:${cell.row * tile + 24};--sprite:url('/assets/sprites/crowd/${sprite}-walk.png');--row:${row * 33.333}%;--frame:${frame * 33.333}%`;

  function nudge(col: number, row: number) {
    if (paused || !canWalk) return;
    const next = { col: player.col + col, row: player.row + row };
    facing = facingFor(player, next);
    if (!plan.isOpen(next.col, next.row) || people.some((person) => person.cell.col === next.col && person.cell.row === next.row)) return;
    player = next;
    steps += 1;
    onstep?.();
  }
  function interact() {
    if (!paused && nearby && !nearby.locked) nearby.run();
  }

  onMount(() => {
    const moves: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const keydown = (event: KeyboardEvent) => {
      if (paused || ['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement | null)?.tagName ?? '')) return;
      if (moves[event.key]) { event.preventDefault(); nudge(...moves[event.key]); }
      else if (['e', 'E', 'Enter'].includes(event.key)) { event.preventDefault(); interact(); }
    };
    const clock = window.setInterval(() => { if (!paused) { walkerStep += 1; stroll(); } }, 700);
    window.addEventListener('keydown', keydown);
    return () => { window.clearInterval(clock); window.removeEventListener('keydown', keydown); };
  });
</script>

<section class="rotunda-playfield walk-playfield" bind:clientWidth={viewWidth} bind:clientHeight={viewHeight} aria-label={label}>
  <div class="camera" style={`width:${plan.width}px;height:${plan.height}px;transform:translate(${cameraX}px,${cameraY}px)`}>
    <PlanFloor {plan} {details} />
    {#each plan.props as prop (prop.id)}
      <img class="prop" class:nearby={nearby?.id === prop.id} class:locked={lockedIds.has(prop.id)} src={prop.art} alt="" style={`left:${prop.x}px;top:${prop.base - prop.height}px;width:${prop.width}px;height:${prop.height}px;z-index:${prop.base};${prop.mirrored ? '--flip:-1' : ''}`} />
    {/each}
    {#each signs as sign (sign.id)}
      <div class="sign" class:nearby={nearby?.id === sign.id} style={`left:${sign.spot.x}px;top:${sign.spot.y}px`}><b>{sign.label}</b>{#if sign.locked && sign.lockedNote}<span>{sign.lockedNote}</span>{/if}</div>
    {/each}
    {#each strollers as walker, index (index)}
      <div class="figure stroller" class:walking={walker.moving} aria-hidden="true" style={figure(walker.cell, walker.facing, walker.sprite)}><i></i></div>
    {/each}
    {#each people as person (person.id)}
      <button class="figure person" class:roams={person.route} class:walking={person.walking && !(person.route && paused)} class:nearby={nearby?.id === person.id} disabled={person.disabled || paused} style={figure(person.cell, person.facing ?? 0, person.sprite)} aria-label={`Talk to ${person.name}`} onclick={person.run}>
        <i aria-hidden="true"></i>{#if person.mark}<em aria-hidden="true">{person.mark}</em>{/if}
      </button>
    {/each}
    <div class="figure player" style={figure(player, facing, playerSprite, steps % 4)}><i aria-hidden="true"></i></div>
    {#each people as person (person.id)}<b class="name" class:roams={person.route} class:near={nearby?.id === person.id} style={`left:${person.cell.col * tile}px;top:${person.cell.row * tile + 27}px`}>{person.name}</b>{/each}
    <b class="name own" style={`left:${player.col * tile}px;top:${player.row * tile + 27}px`}>REP. {playerName}</b>
  </div>
  {#if nearby}<button class="rotunda-prompt" tabindex="-1" onclick={interact}>{nearby.locked ? nearby.lockedPrompt ?? nearby.label : `E · ${nearby.label}`}</button>{/if}
</section>
<div class="corner-map-controls"><button aria-label="Move up" onclick={() => nudge(0, -1)}>▲</button><button aria-label="Move left" onclick={() => nudge(-1, 0)}>◀</button><button class="interact" aria-label="Interact" onclick={interact}>E</button><button aria-label="Move right" onclick={() => nudge(1, 0)}>▶</button><button aria-label="Move down" onclick={() => nudge(0, 1)}>▼</button></div>

<style>
  .camera { position: absolute; left: 0; top: 0; isolation: isolate; transition: transform .14s linear; }
  section.walk-playfield { background: #1c343c !important; box-shadow: 0 10px 0 rgba(5, 18, 27, .45) !important; }
  .prop { position: absolute; max-width: none; transform: translateX(-50%) scaleX(var(--flip, 1)); filter: drop-shadow(3px 3px 0 rgba(28, 44, 48, .28)); pointer-events: none; }
  .prop.nearby { filter: brightness(1.12) drop-shadow(0 0 7px #f0c969); }
  .prop.locked { filter: grayscale(.8) brightness(.7); }
  .sign b, .name { width: max-content; color: #f8e8b8; border: 3px solid #38291d; background: #315b62; box-shadow: 2px 3px rgba(27, 48, 48, .35); font: 700 .56rem 'Pixelify Sans', sans-serif; letter-spacing: .05em; }
  .sign { position: absolute; z-index: 9000; display: grid; justify-items: center; transform: translate(-50%, -50%); pointer-events: none; }
  .sign b { padding: 4px 7px; }
  .sign.nearby b { border-color: #f0c969; }
  .sign span { margin-top: -2px; padding: 3px 5px; color: #fff0b5; border: 2px solid #38291d; background: #873f37; font: 800 .4rem 'Chivo Mono', monospace; }
  .figure { position: absolute; width: 0; height: 0; padding: 0; border: 0; background: none; }
  .figure i { position: absolute; left: -34px; top: -42px; width: 68px; height: 68px; background: var(--sprite) var(--frame) var(--row) / 400% 400%; image-rendering: pixelated; filter: drop-shadow(3px 4px rgba(28, 54, 59, .3)); }
  .name { position: absolute; z-index: 8000; padding: 3px 6px; transform: translateX(-50%); white-space: nowrap; background: #6a4930; pointer-events: none; }
  .name.own { background: #315b62; }
  .name.near { border-color: #f0c969; }
  .figure em { position: absolute; left: 13px; top: -58px; display: grid; place-items: center; width: 24px; height: 24px; color: #38291d; border: 3px solid #fff0c8; border-radius: 50%; background: #e8b956; box-shadow: 0 2px 0 rgba(27, 48, 48, .4); font: 800 .68rem 'Chivo Mono', monospace; }
  .stroller { transition: left .7s linear, top .7s linear; }
  .person { transition: left .15s linear, top .15s linear; cursor: pointer; }
  .roams { transition: left .7s linear, top .7s linear; }
  .person:disabled { opacity: 1; cursor: default; }
  .person.nearby i { filter: drop-shadow(0 0 6px #f0c969); }
  .walking i { animation: walk .7s steps(4, jump-none) infinite; }
  @keyframes walk { from { background-position-x: 0; } to { background-position-x: 100%; } }
  @media (prefers-reduced-motion: reduce) { .camera, .stroller, .person, .roams { transition: none; } .walking i { animation: none; } }
</style>
