import { useRef, useState } from "react";

const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export default function VideoPlayer({ videoRef, src, captions, startAt = 0, onTime, onEnded }) {
  const wrap = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [cc, setCc] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    v.paused ? v.play() : v.pause();
  };
  const toggleCc = () => {
    const tr = videoRef.current.textTracks[0];
    if (tr) tr.mode = cc ? "hidden" : "showing";
    setCc(!cc);
  };
  const fullscreen = () =>
    document.fullscreenElement ? document.exitFullscreen() : wrap.current.requestFullscreen();

  return (
    <div ref={wrap} className="player">
      <video
        ref={videoRef}
        src={src}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={e => {
          setDur(e.target.duration);
          e.target.currentTime = startAt;
          if (e.target.textTracks[0]) e.target.textTracks[0].mode = "showing";
        }}
        onTimeUpdate={e => {
          setTime(e.target.currentTime);
          onTime?.(e.target.currentTime);
        }}
        onEnded={onEnded}
      >
        <track kind="captions" src={captions} srcLang="en" label="English" default />
      </video>

      <div className="controls">
        <button onClick={toggle}>{playing ? "Pause" : "Play"}</button>
        <input type="range" min="0" max={dur || 0} step="0.1" value={time}
          onChange={e => (videoRef.current.currentTime = +e.target.value)} />
        <span>{fmt(time)} / {fmt(dur)}</span>
        <select defaultValue="1" onChange={e => (videoRef.current.playbackRate = +e.target.value)}>
          {[0.5, 1, 1.5, 2].map(r => <option key={r} value={r}>{r}x</option>)}
        </select>
        <button onClick={toggleCc}>CC</button>
        <button onClick={fullscreen}>Fullscreen</button>
      </div>
    </div>
  );
}