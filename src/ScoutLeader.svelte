<script lang="ts">
  import { senateStaffTips } from './congress-talks';
  import Speaker from './Speaker.svelte';
  let { leaderId, oncomplete, onclose }: { leaderId: 'augustus-kane' | 'lucia-marchetti'; oncomplete: () => void; onclose: () => void } = $props();
  let kane = $derived(leaderId === 'augustus-kane');
</script>

<div class="modal-backdrop"><dialog class="scout-panel" open aria-labelledby="scout-title">
  <button class="close" aria-label="Leave conversation" onclick={onclose}>×</button>
  <Speaker face={kane ? 'cloakroom-staffer-neutral' : 'press-row-intern-neutral'} name={kane ? 'Cloakroom staffer' : 'Press Row intern'}>
    <p class="eyebrow">SENATE STAFF</p><h2 id="scout-title">{kane ? 'CLOAKROOM STAFFER' : 'PRESS ROW INTERN'}</h2>
    <p>“{senateStaffTips[leaderId]}”</p>
  </Speaker>
  <button class="primary" onclick={oncomplete}>THANKS FOR THE TIP →</button>
</dialog></div>
