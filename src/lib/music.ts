/**
 * Plays the audio file in src/assets/music if there is one. Otherwise it plays
 * a slow, generated piano piece, so the site has music with nothing to download.
 */
const files = import.meta.glob<string>("../assets/music/*.{mp3,ogg,wav,m4a,aac}", {
  eager: true,
  query: "?url",
  import: "default",
});
const ownSong = Object.values(files)[0];

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);

// One bass note and a handful of notes that sound kind together, per bar.
const BARS = [
  { bass: [38, 50], notes: [62, 66, 69, 73, 74] },
  { bass: [35, 47], notes: [62, 66, 69, 71, 74] },
  { bass: [43, 50], notes: [62, 66, 67, 71, 74] },
  { bass: [45, 52], notes: [61, 64, 69, 71, 76] },
];
const PATTERNS = [
  [0, 2, 3, 1],
  [1, 3, 4, 2],
  [2, 0, 3, 4],
  [0, 1, 2, 4],
];
const BEAT = 0.95;

export class Music {
  private ctx?: AudioContext;
  private master?: GainNode;
  private piano?: AudioNode;
  private song?: HTMLAudioElement;
  private timer = 0;
  private nextBar = 0;
  private bar = 0;
  private level = 0.5;

  private setUp() {
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.level;
    this.master.connect(ctx.destination);

    if (ownSong) {
      this.song = new Audio(ownSong);
      this.song.loop = true;
      ctx.createMediaElementSource(this.song).connect(this.master);
      return;
    }

    // A soft filter, and a long invented room for the notes to ring in.
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 2100;
    const room = ctx.createConvolver();
    const size = ctx.sampleRate * 4;
    const echo = ctx.createBuffer(2, size, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = echo.getChannelData(c);
      for (let i = 0; i < size; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 3.2;
    }
    room.buffer = echo;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    tone.connect(this.master);
    tone.connect(room).connect(wet).connect(this.master);
    this.piano = tone;
  }

  private strike(note: number, at: number, loud: number) {
    const ctx = this.ctx!;
    const f = midi(note);
    [1, 0.42, 0.16, 0.07].forEach((amount, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.value = f * (i + 1) * (1 + i * i * 0.0004);
      const ring = (note < 55 ? 5.5 : 3.8) / (1 + i * 0.7);
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(loud * amount, at + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, at + ring);
      osc.connect(g).connect(this.piano!);
      osc.start(at);
      osc.stop(at + ring);
    });
  }

  private compose = () => {
    const ctx = this.ctx!;
    while (this.nextBar < ctx.currentTime + 1.5) {
      const { bass, notes } = BARS[this.bar % BARS.length];
      const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
      this.strike(bass[0], this.nextBar, 0.17);
      this.strike(bass[1], this.nextBar + BEAT, 0.08);
      pattern.forEach((p, i) => {
        if (i && Math.random() < 0.22) return; // leave some silence
        this.strike(notes[p], this.nextBar + i * BEAT + Math.random() * 0.03, 0.12 + Math.random() * 0.05);
      });
      if (this.bar % 4 === 3) this.strike(notes[4] + 12, this.nextBar + 2.5 * BEAT, 0.05);
      this.nextBar += BEAT * 4;
      this.bar++;
    }
  };

  async play() {
    if (!this.ctx) this.setUp();
    await this.ctx!.resume();
    if (this.song) return void (await this.song.play());
    clearInterval(this.timer);
    this.nextBar = Math.max(this.nextBar, this.ctx!.currentTime + 0.1);
    this.compose();
    this.timer = window.setInterval(this.compose, 500);
  }

  pause() {
    this.song?.pause();
    clearInterval(this.timer);
    void this.ctx?.suspend();
  }

  setLevel(v: number) {
    this.level = v;
    if (this.ctx) this.master!.gain.setTargetAtTime(v, this.ctx.currentTime, 0.06);
  }
}
