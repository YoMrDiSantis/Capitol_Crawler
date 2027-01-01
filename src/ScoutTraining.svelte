<script lang="ts">
  import { scoutIntro } from './congress-talks';
  let { oncomplete }: { oncomplete: () => void } = $props();
</script>

<div class="modal-backdrop"><dialog class="scout-training" open aria-labelledby="scout-training-title"><p class="eyebrow">A NEW ALLY · HOUSE FLOOR</p><h2 id="scout-training-title">MEET YOUR<br /><span>ASSISTANT</span></h2>{#each scoutIntro as line}<p>“{line}”</p>{/each}<button class="primary" onclick={oncomplete}>LET’S GET TO WORK →</button></dialog></div>
