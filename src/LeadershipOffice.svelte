<script lang="ts">
  import { onMount } from 'svelte';
  import PointScene from './PointScene.svelte';

  let { recovered, onrecover, onreturn }: { recovered: boolean; onrecover: () => void; onreturn: () => void } = $props();
  let room = $state<'waiting' | 'office'>('waiting');
  let secretaryGreetingOpen = $state(false);

  onMount(() => { secretaryGreetingOpen = !recovered; });
</script>

{#snippet waitingRoom()}<img src="/assets/luciana-disantis-office-waiting-room.webp" alt="" />{/snippet}
{#snippet innerOffice()}
  <img src="/assets/luciana-disantis-office.webp" alt="" />
  {#if !recovered}<img class="case-picture" src="/assets/luciana-disantis-briefcase-cutout.png" alt="" />{/if}
{/snippet}

<PointScene eyebrow="SENATE LEADERSHIP CORRIDOR" title="SEN. ABBONIZIO'S" accent="OFFICE" status={recovered ? 'DELIVERY COMPLETE' : 'BRIEFCASE RECOVERY'} back="← SENATE" onback={onreturn}
  label={room === 'waiting' ? "Senator Luciana Abbonizio's waiting room" : "Senator Luciana Abbonizio's office"}
  picture={room === 'waiting' ? waitingRoom : innerOffice}
  hotspots={room === 'waiting'
    ? [{ id: 'door', label: 'ENTER OFFICE', left: 40, top: 9, width: 20, height: 31, run: () => room = 'office' }, { id: 'secretary', label: 'TALK TO SECRETARY', left: 14, top: 32, width: 13, height: 21, tag: 'above', run: () => secretaryGreetingOpen = true }]
    : recovered ? [] : [{ id: 'briefcase', label: 'PICK UP BRIEFCASE', left: 69, top: 62, width: 13, height: 19, run: onrecover }]}
  returnLabel={room === 'waiting' ? 'RETURN TO SENATE CORRIDOR' : recovered ? 'BRIEFCASE SECURED · RETURN TO WAITING ROOM' : 'RETURN TO WAITING ROOM'}
  onreturn={() => { if (room === 'office') room = 'waiting'; else onreturn(); }}>
  {#if secretaryGreetingOpen}
    <div class="modal-backdrop"><dialog class="office-secretary-dialogue" open aria-labelledby="secretary-title">
      <p class="eyebrow">OFFICE SECRETARY</p><h2 id="secretary-title">WELCOME TO SEN. ABBONIZIO'S OFFICE</h2>
      {#if recovered}
        <p>You found it! Take the briefcase to Senator Abbonizio on the Senate floor. She will be glad to see it, even if she does not say so.</p>
      {:else}
        <p>Oh - new face! You must be one of ours. This is Senator Abbonizio's office, but she's already headed to the floor - in a rush, as usual, which means she forgot her briefcase again.</p>
        <p>She needs it before the vote starts. The door behind me leads into her office. Find the briefcase and get moving, would you? She's not going to be happy waiting.</p>
        <p>Corridor's back that way when you're ready. Don't get lost - this place eats freshmen alive.</p>
      {/if}
      <button class="primary" onclick={() => secretaryGreetingOpen = false}>{recovered ? 'ON MY WAY →' : "I'LL GET IT →"}</button>
    </dialog></div>
  {/if}
</PointScene>

<style>
  .case-picture { position: absolute; left: 70%; top: 63%; z-index: 1; width: 11%; height: auto; filter: drop-shadow(3px 4px rgba(0, 0, 0, .38)); }
</style>
