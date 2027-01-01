<script lang="ts">
  import { jurisdictionByCode } from './jurisdictions';

  let { jurisdictionCode }: { jurisdictionCode: string } = $props();

  const home = $derived(jurisdictionByCode(jurisdictionCode));
  const place = $derived(!home ? 'your state' : ['DC', 'VI', 'MP'].includes(home.code) ? `the ${home.name}` : home.name);
  const paper = $derived(home?.code === 'DC' ? 'District' : home?.name ?? 'Hometown');
  const city = $derived(home?.code === 'DC' ? 'Washington, D.C.' : home?.capital || 'Back Home');
</script>

<article>
  <header><strong>The {paper} Neighbor</strong><span>News from {place}</span></header>
  <h2 id="clipping-title">“The Page Won’t Load”</h2>
  <p class="deck">Families ask for better internet and tools at school</p>
  <div class="story">
    <p><b>{city.toUpperCase()}.</b> Maya Torres had ten minutes to finish her science quiz. She spent nine of them watching a loading circle.</p>
    <p>“I knew the answers,” said the seventh grader. “The page just wouldn’t load.”</p>
    <p>Her class shares eight old laptops. Two are missing keys. Only one can read words out loud, so a classmate who needs that has to wait for a turn.</p>
    <p>Her teacher, Mr. Reed, wants to help. “I was hired to teach science,” he said. “Most days I fix computers first. Nobody ever showed me how.”</p>
    <p>Last week, 200 neighbors filled the school gym. They asked for three things: internet that works, newer tools that every student can use, and training for teachers.</p>
    <p>Maya’s grandmother started the petition. “Our kids are ready to learn,” she said. “Somebody in Congress needs to read this.”</p>
  </div>
  <small>This story and the people in it are made up for the game.</small>
</article>

<style>
  article { padding: 18px 24px 14px; font-family: Georgia, 'Times New Roman', serif; background: #f3ecd9; clip-path: polygon(0 1%, 12% 0, 31% 1%, 55% 0, 78% 1%, 100% 0, 99% 34%, 100% 68%, 99% 100%, 70% 99%, 44% 100%, 20% 99%, 0 100%, 1% 60%); }
  header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 6px; border-bottom: 4px double #292015; }
  header strong { font-size: 1.2rem; }
  header span { font-size: .8rem; font-style: italic; }
  article header + h2 { margin: 14px 0 2px; color: #292015; font: 700 2.1rem/1.05 Georgia, 'Times New Roman', serif; }
  .deck { margin: 0 0 12px; font-size: 1rem; font-style: italic; }
  .story { columns: 2; column-gap: 24px; column-rule: 1px solid #b7a988; }
  .story p { margin: 0 0 9px; font-size: .92rem; line-height: 1.45; }
  small { display: block; margin-top: 6px; color: #5d5037; font-size: .75rem; }
  @media (max-width: 600px) { .story { columns: 1; } header { display: block; } }
</style>
