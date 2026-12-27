<script lang="ts">
  let { cheated, oncheat, onclose }: { cheated: boolean; oncheat: () => void; onclose: () => void } = $props();

  const topics = [
    { label: 'What is a warrant?', reply: 'A warrant is written permission from a judge. Police have to show the judge a good reason, called probable cause. The warrant says what place they can search and what they are looking for.' },
    { label: 'Is a warrant always needed?', reply: 'Not always. Courts allow some exceptions. For example, police may search a car without one if they have probable cause to believe it holds evidence of a crime. Being curious does not count!' }
  ];
  let reply = $state('Whoa, hands off the car! You are not allowed to search it without a warrant. The 4th Amendment protects people from unreasonable searches by the government. And you, Representative, work for the government.');
  let words = $state('');
  let unlocked = $state(false);
  let field: HTMLInputElement;

  $effect(() => field?.focus());

  function say(event: SubmitEvent) {
    event.preventDefault();
    const said = words.trim();
    if (!said) return;
    words = '';
    if (said.toLowerCase().replace(/[^a-z]/g, '') === 'disantis') {
      unlocked = true;
      reply = cheated
        ? 'You already used that name. Every door is still open.'
        : 'Oh! You know Mr. DiSantis? Then go right ahead. Every building and room is open to you now. But I am writing this down. If you finish the game this way, your certificate will show it.';
      if (!cheated) oncheat();
    } else {
      reply = 'Nice try. That is still not a warrant.';
    }
  }
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') onclose(); }} />

<div class="modal-backdrop">
  <dialog class="house-room-dialog caucus-guide party-D" open aria-labelledby="car-owner-title">
    <button class="close" aria-label="Close" onclick={onclose}>×</button>
    <header><i aria-hidden="true" style="background-image:url('/assets/sprites/crowd/tourist-male-walk.png')"></i><div><p>CAR OWNER</p><h2 id="car-owner-title">{unlocked ? 'EVERY DOOR IS OPEN' : 'GOT A WARRANT?'}</h2></div></header>
    <section class="room-dialogue" aria-live="polite"><p>{reply}</p></section>
    <nav class="caucus-topics" aria-label="Questions">
      {#each topics as topic}<button onclick={() => reply = topic.reply}>{topic.label}</button>{/each}
    </nav>
    <form class="car-owner-say" onsubmit={say}>
      <input bind:this={field} bind:value={words} aria-label="Say something to the car owner" placeholder="Say something..." autocomplete="off" spellcheck="false" maxlength="60" />
      <button type="submit">SAY IT</button>
    </form>
    <button class="primary" onclick={onclose}>WALK AWAY →</button>
  </dialog>
</div>
