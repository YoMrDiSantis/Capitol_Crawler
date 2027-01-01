<script lang="ts">
  let { oncontinue }: { oncontinue: () => void } = $props();
  let downloaded = $state(false);
  let canvas: HTMLCanvasElement;

  // The card is drawn once, so the picture on screen and the downloaded file always match.
  $effect(() => {
    const context = canvas.getContext('2d')!;
    const ben = new Image();
    const draw = async () => {
      await Promise.allSettled([document.fonts.load("700 90px 'Pixelify Sans'"), document.fonts.load("700 26px 'Chivo Mono'")]);
      context.fillStyle = '#e8b956';
      context.fillRect(0, 0, 1600, 1000);
      context.fillStyle = '#f1cd7c';
      for (let ray = 0; ray < 24; ray += 2) {
        context.beginPath();
        context.moveTo(800, 560);
        context.arc(800, 560, 1200, ray * Math.PI / 12, (ray + 1) * Math.PI / 12);
        context.fill();
      }
      context.imageSmoothingEnabled = false;
      if (ben.naturalWidth) context.drawImage(ben, 490, 235, 620, 620);
      context.strokeStyle = '#12213a';
      context.lineWidth = 28;
      context.strokeRect(14, 14, 1572, 972);
      context.textAlign = 'center';
      context.lineJoin = 'round';
      const shout = (text: string, y: number, size: number) => {
        context.font = `700 ${size}px 'Pixelify Sans', Impact, sans-serif`;
        context.lineWidth = size / 5;
        context.strokeStyle = '#12213a';
        context.strokeText(text, 800, y);
        context.fillStyle = '#ffffff';
        context.fillText(text, 800, y);
      };
      shout('OOOOHHH...', 185, 150);
      shout("I'M TELLING HIM YOU CHEATED!", 880, 98);
      context.font = "700 26px 'Chivo Mono', monospace";
      context.fillStyle = '#12213a';
      context.fillText('CAPITOL HILL CRAWLER · FINISHED WITH A CHEAT CODE · NO SCORE', 800, 945);
    };
    ben.onload = draw;
    ben.onerror = draw;
    ben.src = '/assets/portraits/small/ben-venello-concerned.webp';
  });

  function download() {
    const link = document.createElement('a');
    link.download = 'capitol-hill-crawler-you-cheated.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    downloaded = true;
  }
</script>

<div class="modal-backdrop"><dialog class="certificate-panel cheater-panel" open aria-labelledby="cheater-title">
  <p class="eyebrow">NO SCORE RECORDED</p><h2 id="cheater-title">COMPLETION<br /><span>NOT VERIFIED</span></h2>
  <canvas bind:this={canvas} width="1600" height="1000" aria-label="Mr. Ben Venello frowns. The caption says: Oooohhh, I'm telling him you cheated!"></canvas>
  <p>Someone got past the locked doors by dropping Mr. DiSantis's name. Start a new campaign to earn a real certificate.</p>
  <button class="primary" onclick={download}>{downloaded ? 'DOWNLOAD AGAIN' : 'DOWNLOAD THE EVIDENCE'}</button>
  <button class="text-button" onclick={oncontinue}>RETURN TO TITLE SCREEN</button>
</dialog></div>
