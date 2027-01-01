// The background score: a quiet “America the Beautiful” (Samuel A. Ward, 1882, public domain),
// played with simple synthesizer notes, so there is no sound file to download.
const MUSIC_KEY = 'capitol-hill-crawler-music-v1';
const beat = 60 / 76;
/** [note, beats]. Notes are MIDI numbers, where 60 is middle C. */
const melody: [number, number][] = [
  [67, 1], [67, 1.5], [64, .5], [64, 1], [67, 1], [67, 1.5], [62, .5], [62, 1], [64, 1], [65, 1], [67, 1], [69, 1], [71, 1], [67, 3],
  [67, 1], [67, 1.5], [64, .5], [64, 1], [67, 1], [67, 1.5], [62, .5], [62, 1], [74, 1], [73, 1], [74, 1], [76, 1], [69, 1], [74, 3],
  [67, 1], [76, 1.5], [76, .5], [74, 1], [72, 1], [72, 1.5], [71, .5], [71, 1], [72, 1], [74, 1], [71, 1], [69, 1], [67, 1], [72, 3],
  [72, 1], [72, 1.5], [69, .5], [69, 1], [72, 1], [72, 1.5], [67, .5], [67, 1], [67, 1], [69, 1], [72, 1], [67, 1], [74, 1], [72, 3]
];
/** One chord for each four-beat bar, starting after the pickup note. */
const chords = [
  [48, 52, 55], [43, 47, 50], [43, 50, 53], [48, 52, 55], [48, 52, 55], [43, 47, 50], [50, 54, 57], [43, 47, 50],
  [48, 52, 55], [43, 47, 53], [43, 47, 53], [48, 52, 55], [41, 45, 48], [48, 52, 55], [43, 47, 53], [48, 52, 55]
];
const verse = 1 + chords.length * 4;
/** The chords play alone between verses, so the tune does not wear out its welcome. */
const loop = verse * 2 + 4;
const volume = .16;

type Note = { at: number; note: number; length: number; gain: number; wave: OscillatorType };
function score(): Note[] {
  const notes: Note[] = [];
  let at = 0;
  for (const [note, length] of melody) { notes.push({ at, note, length, gain: .5, wave: 'triangle' }); at += length; }
  for (const start of [1, verse + 1]) chords.forEach((chord, bar) => {
    notes.push({ at: start + bar * 4, note: chord[0], length: 3.8, gain: .42, wave: 'triangle' });
    [0, 1, 2, 1].forEach((voice, step) => notes.push({ at: start + bar * 4 + step, note: chord[voice] + 12, length: 1.4, gain: .17, wave: 'sine' }));
  });
  return notes.sort((a, b) => a.at - b.at);
}
const notes = score();

export function playNote(context: BaseAudioContext, out: AudioNode, note: Note, start: number) {
  const tone = context.createOscillator();
  const envelope = context.createGain();
  const end = start + note.length * beat;
  tone.type = note.wave;
  tone.frequency.value = 440 * 2 ** ((note.note - 69) / 12);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(note.gain, start + .04);
  envelope.gain.exponentialRampToValueAtTime(note.gain * .35, end);
  envelope.gain.linearRampToValueAtTime(0, end + .25);
  tone.connect(envelope).connect(out);
  tone.start(start);
  tone.stop(end + .3);
}

export const musicWanted = () => { try { return localStorage.getItem(MUSIC_KEY) !== 'off'; } catch { return true; } };

/** Browsers stay silent until the player taps or presses a key, so the music waits for that. */
export function createMusic() {
  let context: AudioContext | undefined;
  let master: GainNode;
  let wanted = musicWanted();
  let index = 0;
  let loopStart = 0;

  function fill() {
    if (!context || context.state !== 'running') return;
    // Videos with sound have their own music.
    const video = [...document.querySelectorAll('video')].some((item) => !item.paused && !item.ended && !item.muted);
    master.gain.setTargetAtTime(video ? 0 : volume, context.currentTime, .25);
    while (loopStart + notes[index].at * beat < context.currentTime + 1.5) {
      playNote(context, master, notes[index], Math.max(context.currentTime, loopStart + notes[index].at * beat));
      index += 1;
      if (index === notes.length) { index = 0; loopStart += loop * beat; }
    }
  }
  function update() {
    if (!wanted || document.hidden) { void context?.suspend(); return; }
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
      loopStart = context.currentTime + .3;
    }
    void context.resume().then(fill);
  }
  const wake = () => { if (wanted && context?.state !== 'running') update(); };
  const hide = () => { if (context) update(); };
  for (const type of ['pointerup', 'keydown']) window.addEventListener(type, wake);
  document.addEventListener('visibilitychange', hide);
  const clock = window.setInterval(fill, 500);

  return {
    set(on: boolean) {
      wanted = on;
      try { localStorage.setItem(MUSIC_KEY, on ? 'on' : 'off'); } catch { /* The choice lasts for this visit. */ }
      update();
    },
    state: () => context?.state ?? 'waiting',
    stop() {
      for (const type of ['pointerup', 'keydown']) window.removeEventListener(type, wake);
      document.removeEventListener('visibilitychange', hide);
      window.clearInterval(clock);
      void context?.close();
    }
  };
}
