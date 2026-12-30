import { Music2, Pause, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { music } from "../data/personalContent";
import { Music } from "../lib/music";

/** Silent until she presses play. Volume and mute appear once music is on. */
export function MusicPlayer() {
  const engine = useRef<Music | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [volume, setVolume] = useState(music.startingVolume);

  useEffect(() => () => engine.current?.pause(), []);

  // On phones the label tucks away once she starts reading.
  useEffect(() => {
    const check = () => setScrolled(scrollY > 200);
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  const apply = (v: number, m: boolean) => {
    setVolume(v);
    setMuted(m);
    engine.current?.setLevel(m ? 0 : v);
  };

  const toggle = async () => {
    if (playing) {
      engine.current?.pause();
      setPlaying(false);
      return;
    }
    engine.current ??= new Music();
    engine.current.setLevel(muted ? 0 : volume);
    setStarted(true);
    setPlaying(true);
    try {
      await engine.current.play();
    } catch {
      setPlaying(false);
    }
  };

  const round = "grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-ivory/15";

  return (
    <div role="group" aria-label="Music" className="fixed bottom-3 left-3 z-40 flex items-center rounded-full bg-night/85 p-1 shadow-lg ring-1 ring-ivory/20 sm:bottom-5 sm:left-5">
      <button type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} className={started ? round : "flex h-11 items-center gap-2.5 rounded-full px-4 text-[.95rem] transition-colors hover:bg-ivory/15"}>
        {playing ? <Pause size={18} /> : <Music2 size={18} />}
        {!started && <span className={scrolled ? "max-sm:hidden" : ""}>{music.label}</span>}
      </button>
      {started && (
        <>
          <button type="button" onClick={() => apply(volume || 0.5, !(muted || volume === 0))} aria-label="Mute" aria-pressed={muted || volume === 0} className={round}>
            {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => apply(Number(e.target.value), false)}
            aria-label="Volume"
            className="mr-4 h-11 w-20 sm:w-24"
          />
        </>
      )}
    </div>
  );
}
