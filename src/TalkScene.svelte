<script module lang="ts">
  /** `run` leaves the talk box and does something. `text` keeps talking. */
  export type Topic = { label: string; text?: string; image?: string; run?: () => void };
  export type Talk = { speaker: string; text: string; image?: string; topics?: Topic[]; close?: string };
  export type TalkSpot = { id: string; label: string; left: number; top: number; width: number; height: number; tag?: 'above' | 'below' | 'inside'; talk?: Talk; run?: () => void };
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import PointScene from './PointScene.svelte';

  // A point-and-click White House room where every person and object has something to say.
  let { title, accent, label, picture, spots, opening, onreturn }: {
    title: string; accent: string; label: string; picture: Snippet; spots: TalkSpot[];
    /** The spot that speaks as the player walks in. */
    opening?: string;
    onreturn: () => void;
  } = $props();

  let openId = $state<string | undefined>((() => opening)());
  let reply = $state<string | null>(null);
  let replyImage = $state<string | undefined>();
  let talk = $derived(spots.find((spot) => spot.id === openId)?.talk);

  function use(spot: TalkSpot) {
    reply = null;
    replyImage = undefined;
    if (spot.run) spot.run(); else openId = spot.id;
  }
  function choose(topic: Topic) {
    if (topic.run) { openId = undefined; topic.run(); } else { reply = topic.text ?? null; replyImage = topic.image; }
  }
</script>

<div class="room">
  <PointScene eyebrow="WHITE HOUSE · WEST WING" {title} {accent} status="CLICK AROUND THE ROOM" back="← HALLWAY" onback={onreturn} {label} {picture} returnLabel="RETURN TO HALLWAY" {onreturn} hotspots={spots.map((spot) => ({ ...spot, run: () => use(spot) }))}>
    {#if talk}
      <div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-label={talk.speaker}>
        <div class="talker">{#if talk.image}<img src={replyImage ?? talk.image} alt="" />{/if}<div><p class="eyebrow">{talk.speaker}</p><p class="line" aria-live="polite">{reply ?? talk.text}</p></div></div>
        {#if talk.topics}<div class="topics">{#each talk.topics as topic (topic.label)}<button onclick={() => choose(topic)}>{topic.label}</button>{/each}</div>{/if}
        <button class="primary" onclick={() => openId = undefined}>{talk.close ?? 'BACK TO THE ROOM'} →</button>
      </dialog></div>
    {/if}
  </PointScene>
</div>

<style>
  .room { position: fixed; inset: 0; z-index: 19; overflow: auto; }
  .talker { display: flex; align-items: flex-start; gap: 18px; }
  .talker img { flex: none; width: 104px; height: 104px; border: 4px solid #3a2a1e; background: #b9d0d6; image-rendering: pixelated; }
  .line { margin: 8px 0 0; font: .78rem/1.7 'Chivo Mono', monospace; }
  .topics { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 18px 0 8px; }
  .topics button { padding: 10px; color: #f6e6bc; border: 3px solid #3a2a1e; background: #345e5b; font: 700 .66rem 'Pixelify Sans', sans-serif; cursor: pointer; }
  .topics button:hover, .topics button:focus-visible { color: #3a2a1e; background: #f0cd76; }
  @media (max-width: 600px) { .topics { grid-template-columns: 1fr; } .talker { flex-direction: column; } }
</style>
