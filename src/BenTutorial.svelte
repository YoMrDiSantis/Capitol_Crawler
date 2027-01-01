<script lang="ts">
  import Portrait from './Portrait.svelte';
  import { benVenelloDialogue } from './story-dialogue';
  let { playerName, onnotebook, oncomplete }: { playerName: string; /** Adds the first entry and opens the Notebook to it. */ onnotebook: () => void; oncomplete: () => void } = $props();
  let page = $state(0);
  let openedNotebook = $state(false);

  const pages: { title: string; text: string; opensNotebook?: boolean; after?: string }[] = [
    {
      title: 'WELCOME TO THE HOUSE',
      text: benVenelloDialogue.opening[0].text
    },
    {
      title: 'WHAT WILL YOU MAKE INTO LAW?',
      text: benVenelloDialogue.opening[1].text
    },
    {
      title: 'NEWS FROM HOME',
      text: benVenelloDialogue.opening[2].text
    },
    {
      title: 'EARN SUPPORT',
      text: benVenelloDialogue.opening[3].text
    },
    {
      title: 'INFLUENCE',
      text: 'Every correct answer earns Influence, or INF. One right answer is enough to buy at least two study questions at the Rotunda Shop, and four Notebook finds will buy one. Spend it. Your final score counts what you earn, not what you save.'
    },
    {
      title: 'YOUR NOTEBOOK',
      opensNotebook: true,
      text: 'Your Notebook holds questions you may be asked, with their answers. I just wrote your first one in it. Open it and click the question to see the answer. Close the Notebook when you are done, and I will be right here.',
      after: 'That is all there is to it. You will find more entries in the Rotunda Shop, on message boards, in side rooms, and by talking to tourists around D.C. Open your Notebook any time between conversations. It stays closed while someone is asking you a question.'
    },
    {
      title: 'ROTUNDA SHOP',
      text: 'Shop questions show you the answer right away and go in your Notebook. Every fifth one comes with a free Talking Points Memo, which turns a typed question into choices. Coffee stops the clock, and a Hearing Aid clears up a mumbled question.'
    },
    {
      title: 'SUPER PAC',
      text: 'The Shop also offers one high-stakes option: a Super PAC. It is expensive, and you may carry two. Use one before the House Committee hearing to secure a stronger hearing, or save one for a Senate Filibuster. In the Cloakroom Subway, it clears five Rogue Nodes at once. It is a contingency tool, never required to finish the campaign.'
    },
    {
      title: 'START WITH WREN',
      text: benVenelloDialogue.opening[4].text
    }
  ];

  let current = $derived(pages[page]);
  let showNotebook = $derived(Boolean(current.opensNotebook) && !openedNotebook);
  let lastPage = $derived(page === pages.length - 1);
</script>

<div class="modal-backdrop">
  <dialog class="ben-tutorial" open aria-labelledby="ben-title">
    <header>
      <Portrait character="venello" name="Mr. Ben Venello" initials="BV" mood={page === 0 ? 'welcoming' : page === 7 ? 'encouraging' : 'thoughtful'} />
      <div><p>HOUSE MENTOR · MR. BEN VENELLO</p><h2 id="ben-title">{current.title}</h2></div>
    </header>
    <div class="tutorial-copy"><p>{(current.after && openedNotebook ? current.after : current.text).replace('{name}', playerName)}</p></div>
    <footer><span>{page + 1} / {pages.length}</span><button class="primary" onclick={() => { if (showNotebook) { openedNotebook = true; onnotebook(); } else if (lastPage) oncomplete(); else page += 1; }}>{showNotebook ? 'OPEN MY NOTEBOOK' : lastPage ? 'TIME TO DECIDE' : 'CONTINUE'} →</button></footer>
  </dialog>
</div>
