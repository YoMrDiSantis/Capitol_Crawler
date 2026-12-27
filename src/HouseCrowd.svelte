<script lang="ts">
  import { onMount } from 'svelte';
  import { houseTileSize as tileSize } from './house-map';

  // Background people. They have no dialogue and never block the player; they only walk on
  // open floor and keep off tiles that belong to named characters and doors.
  let { isOpen, paused }: { isOpen: (column: number, row: number) => boolean; paused: boolean } = $props();

  type Person = { id: number; column: number; row: number; facing: number; sprite: string; walking: boolean; rest: number; minColumn: number; maxColumn: number; minRow: number; maxRow: number };

  // Sprite sheet rows: 0 toward the viewer, 1 left, 2 right, 3 away.
  const directions = [
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: -1 }
  ];
  const areas = [
    { people: 46, column: 41, row: 5, columns: 109, rows: 22, tourists: false },
    { people: 3, column: 91, row: 28, columns: 9, rows: 5, tourists: false },
    { people: 6, column: 71, row: 33, columns: 50, rows: 3, tourists: false },
    { people: 22, column: 12, row: 37, columns: 168, rows: 2, tourists: true },
    { people: 4, column: 4, row: 5, columns: 19, rows: 10, tourists: false },
    { people: 4, column: 167, row: 5, columns: 20, rows: 10, tourists: false },
    { people: 4, column: 27, row: 5, columns: 9, rows: 22, tourists: false },
    { people: 4, column: 154, row: 5, columns: 9, rows: 22, tourists: false }
  ];
  const skinTones = ['light', 'medium', 'tan', 'brown', 'dark'];
  const roamColumns = 16;
  const groups = 4;
  const stepTime = 640;

  function spriteFor(index: number, tourists: boolean) {
    if (tourists && index % 2) return index % 4 === 1 ? 'tourist-female-walk.png' : 'tourist-male-walk.png';
    const suit = Math.floor(index / 2) % 2 ? 1 : 2;
    return `${index % 2 ? `female-congresswoman-${suit}` : `male-congressman-${suit}`}-${skinTones[index % skinTones.length]}-walk.png`;
  }

  function placePeople() {
    const people: Person[] = [];
    const taken = new Set<string>();
    for (const area of areas) {
      for (let index = 0; index < area.people; index += 1) {
        // Spread people evenly along the area, then pick any open tile in that slice.
        const slice = area.columns / area.people;
        for (let attempt = 0; attempt < 40; attempt += 1) {
          const column = Math.floor(area.column + (index + Math.random()) * slice);
          const row = area.row + Math.floor(Math.random() * area.rows);
          if (!isOpen(column, row) || taken.has(`${column},${row}`)) continue;
          taken.add(`${column},${row}`);
          people.push({
            id: people.length,
            column,
            row,
            facing: Math.floor(Math.random() * 4),
            sprite: spriteFor(index, area.tourists),
            walking: false,
            rest: Math.floor(Math.random() * 4),
            minColumn: Math.max(area.column, column - roamColumns),
            maxColumn: Math.min(area.column + area.columns - 1, column + roamColumns),
            minRow: area.row,
            maxRow: area.row + area.rows - 1
          });
          break;
        }
      }
    }
    return people;
  }

  let people = $state<Person[]>([]);

  function step(person: Person) {
    if (person.rest > 0) {
      person.rest -= 1;
      person.walking = false;
      return;
    }
    if (Math.random() < 0.05) {
      person.rest = 3 + Math.floor(Math.random() * 6);
      person.walking = false;
      return;
    }
    const canGo = (facing: number) => {
      const column = person.column + directions[facing].x;
      const row = person.row + directions[facing].y;
      return column >= person.minColumn && column <= person.maxColumn && row >= person.minRow && row <= person.maxRow
        && isOpen(column, row)
        && !people.some((other) => other !== person && other.column === column && other.row === row);
    };
    let facing = person.facing;
    if (!canGo(facing) || Math.random() < 0.1) {
      const back = 3 - facing;
      const choices = [0, 1, 2, 3].filter((option) => option !== back && canGo(option));
      if (choices.length) facing = choices[Math.floor(Math.random() * choices.length)];
      else if (canGo(back)) facing = back;
      else {
        person.walking = false;
        return;
      }
    }
    person.facing = facing;
    person.column += directions[facing].x;
    person.row += directions[facing].y;
    person.walking = true;
  }

  onMount(() => {
    people = placePeople();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tick = 0;
    // A quarter of the crowd steps at a time so they do not march in unison.
    const timer = setInterval(() => {
      if (document.hidden) return;
      tick = (tick + 1) % groups;
      for (const person of people) {
        if (person.id % groups !== tick) continue;
        if (paused) person.walking = false;
        else step(person);
      }
    }, stepTime / groups);
    return () => clearInterval(timer);
  });
</script>

<div class="house-crowd" style={`--step-time:${stepTime}ms`} aria-hidden="true">
  {#each people as person (person.id)}
    <i class:walking={person.walking} style={`transform:translate(${person.column * tileSize}px,${person.row * tileSize}px);z-index:${person.row};--sprite-image:url('/assets/sprites/crowd/${person.sprite}');--sprite-row:${(person.facing * 100) / 3}%`}></i>
  {/each}
</div>
