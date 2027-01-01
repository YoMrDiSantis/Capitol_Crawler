<script lang="ts">
  import ClippingArticle from './ClippingArticle.svelte';
  import { committeeMembers } from './committee-members';

  let { committeeStatus, approvedAmendments, jurisdictionCode, onclose }: {
    committeeStatus: string;
    approvedAmendments: string[];
    jurisdictionCode: string;
    onclose: () => void;
  } = $props();

  // Page 1 is the newspaper story that started the bill. Page 2 is the bill itself.
  let page = $state<1 | 2>(1);
  let scroll: HTMLDialogElement;
  function turnPage() {
    page = page === 1 ? 2 : 1;
    scroll.scrollTop = 0;
  }
</script>

<div class="modal-backdrop">
  <dialog class="bill-scroll" open aria-labelledby="bill-scroll-title" bind:this={scroll}>
    <button class="close" aria-label="Close bill scroll" onclick={onclose}>×</button>
    {#if page === 1}
    <p class="eyebrow" id="bill-scroll-title">H.R. 218 · WHERE THIS BILL BEGAN</p>
    <ClippingArticle {jurisdictionCode} />
    {:else}
    <p class="eyebrow">H.R. 218 · LIVING BILL SCROLL</p>
    <h2 id="bill-scroll-title">CONNECTED CLASSROOMS ACT</h2>
    <p class="bill-intro">A fictional education bill to help public schools improve reliable internet access, learning tools, and teacher support.</p>

    <section class="bill-goals">
      <h3>Starting Goals</h3>
      <ol>
        <li>Expand reliable high-speed internet access for public schools.</li>
        <li>Replace outdated learning technology and accessibility equipment.</li>
        <li>Support teacher training and ongoing maintenance for classroom tools.</li>
      </ol>
    </section>

    <section>
      <div class="markup-heading"><h3>Committee Review</h3><strong>{committeeStatus}</strong></div>
      {#if committeeStatus === 'Not started' || committeeStatus === 'Markup unlocked'}
        <p class="committee-hidden-note">The Committee has not released its proposed amendments yet. Once markup is complete, the bill will show which details were considered and approved.</p>
      {:else}
        <div class="amendment-list">
          {#each [...committeeMembers].sort((a, b) => Number(approvedAmendments.includes(b.change)) - Number(approvedAmendments.includes(a.change))) as member (member.id)}
            {@const approved = approvedAmendments.includes(member.change)}
            <article class:approved>
              <span aria-hidden="true">{approved ? '✓' : '×'}</span>
              <div><h4>{member.change}</h4><p>{member.summary}{approved ? ` Added by ${member.name}.` : ''}</p></div>
              <b>{approved ? 'ADDED' : 'NOT INCLUDED'}</b>
            </article>
          {/each}
        </div>
      {/if}
    </section>
    <p class="source">Committee details are fictional educational content. They make the bill easier to understand but do not change civics-answer correctness or NPC vote values.</p>
    {/if}
    <footer class="pages"><span>PAGE {page} OF 2</span><button class="primary" onclick={turnPage}>{page === 1 ? 'READ THE BILL →' : '← NEWSPAPER CLIPPING'}</button></footer>
  </dialog>
</div>

<style>
  .pages { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; font: 700 .72rem 'Chivo Mono', monospace; }
  .pages button { margin: 0; }
</style>
