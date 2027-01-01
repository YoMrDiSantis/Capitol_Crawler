<script lang="ts">
  let { delivered, onclose }: { delivered: boolean; onclose: () => void } = $props();
</script>

<div class="modal-backdrop"><dialog class="rotunda-notice" open aria-labelledby="office-door-title">
  <button class="close" aria-label="Close" onclick={onclose}>×</button>
  <p class="eyebrow">SEN. ABBONIZIO’S OFFICE</p><h2 id="office-door-title">THE DOOR IS LOCKED</h2>
  {#if delivered}
    <p>A note is taped to the door: “Briefcase found. Thank you! The office is closed for the day.”</p>
  {:else}
    <p>A note is taped to the door: “Senator Abbonizio is seeing people out on the Senate floor. Please come back later.”</p>
    <p class="rotunda-tip">Tip: Find Senator Abbonizio on the Senate floor and talk to her first.</p>
  {/if}
  <button class="primary" onclick={onclose}>BACK TO THE SENATE</button>
</dialog></div>
