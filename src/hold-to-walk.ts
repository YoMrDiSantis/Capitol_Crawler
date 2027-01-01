/** Lets a phone player hold an on-screen arrow to keep walking, the way holding a key does. */
export function holdToWalk() {
  let button: HTMLButtonElement | undefined;
  let wait = 0;
  let clock = 0;
  let walked = false;
  const stop = () => { window.clearTimeout(wait); window.clearInterval(clock); button = undefined; };
  const start = (event: PointerEvent) => {
    stop();
    walked = false;
    const pressed = (event.target as Element | null)?.closest<HTMLButtonElement>('.corner-map-controls button:not(.interact)');
    if (!pressed) return;
    button = pressed;
    wait = window.setTimeout(() => {
      clock = window.setInterval(() => {
        // A dialog or a new room can replace the arrow while it is still held.
        if (!button?.isConnected) { stop(); return; }
        button.click();
        walked = true;
      }, 130);
    }, 220);
  };
  // Letting go after a long press also sends a tap, which would add one unwanted step.
  const tap = (event: MouseEvent) => { if (walked && event.isTrusted) { walked = false; event.stopPropagation(); event.preventDefault(); } };
  const menu = (event: Event) => { if ((event.target as Element | null)?.closest('.corner-map-controls')) event.preventDefault(); };
  window.addEventListener('pointerdown', start);
  for (const type of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(type, stop);
  window.addEventListener('click', tap, true);
  window.addEventListener('contextmenu', menu);
  return () => {
    stop();
    window.removeEventListener('pointerdown', start);
    for (const type of ['pointerup', 'pointercancel', 'blur']) window.removeEventListener(type, stop);
    window.removeEventListener('click', tap, true);
    window.removeEventListener('contextmenu', menu);
  };
}
