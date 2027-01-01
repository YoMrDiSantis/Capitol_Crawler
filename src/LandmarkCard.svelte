<script lang="ts">
  import { landmarkText } from './story-dialogue';
  let { landmark, oncontinue, onclose }: { landmark: string; oncontinue: () => void; onclose: () => void } = $props();
  const storyKeys: Record<string, keyof typeof landmarkText> = { capitol: 'capitol', 'white-house': 'white-house', monument: 'monument', reflecting: 'reflecting', lincoln: 'lincoln', smithsonian: 'smithsonian', library: 'library', court: 'court', cafe: 'cafe', press: 'press', duncan: 'duncan', tourists: 'tourists' };
  // The same art the D.C. map uses, so the card shows the place the player just walked up to.
  const pictures: Record<string, string> = { capitol: 'US Capitol', 'white-house': 'White House', monument: 'Washington Monument', reflecting: 'Reflection Pool', lincoln: 'Lincoln Memorial', smithsonian: 'Smithsonian', library: 'Library of Congress', court: 'Supreme Court', cafe: 'Cafe', press: 'Press Building', duncan: "Duncan's Bench", tourists: 'Visitor Center' };
  let info = $derived(landmarkText[storyKeys[landmark] ?? 'mall']);
</script>
<div class="modal-backdrop"><dialog class="landmark-card" open aria-labelledby="landmark-card-title"><button class="close" aria-label="Close landmark card" onclick={onclose}>×</button><div class="picture"><img src={`/assets/dc-map-singles/${encodeURIComponent(pictures[landmark] ?? 'US Capitol')}.png`} alt="" /></div><p class="eyebrow">WASHINGTON, D.C. LANDMARK</p><h2 id="landmark-card-title">{info.title}</h2><p>{info.body}</p><p>{info.reflection}</p><button class="primary" onclick={oncontinue}>CONTINUE →</button></dialog></div>

<style>
  .picture { display: flex; align-items: flex-end; justify-content: center; height: 190px; margin: -30px -30px 20px; padding: 18px 16px 12px; border-bottom: 5px solid #d5ad55; background: url('/assets/dc-tiles/grass-seamless.png') 0 calc(100% + 44px) / 128px 96px repeat-x, linear-gradient(#7fb4cf, #d9e8dc 70%); }
  .picture img { max-width: 100%; max-height: 100%; object-fit: contain; image-rendering: pixelated; filter: drop-shadow(0 4px 0 rgba(20, 40, 30, .35)); }
</style>
