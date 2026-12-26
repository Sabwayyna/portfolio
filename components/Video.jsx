"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const SPEEDS = [1, 1.5, 2, 0.5];
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Plays by itself while on screen, with a bar to pause, skip and speed up. */
export default function Video({ slug, item, first }) {
  const ref = useRef(null);
  const bar = useRef(null);
  const time = useRef(null);
  const held = useRef(false); // the viewer pressed pause, so leave it paused
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [muted, setMuted] = useState(true);
  const [stopped, setStopped] = useState(false); // same, for the bar

  useEffect(() => {
    const v = ref.current;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!held.current) v.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const paint = () => {
    const v = ref.current;
    if (!v || !v.duration || !bar.current) return;
    const at = v.currentTime / v.duration;
    bar.current.value = at;
    bar.current.style.setProperty("--at", `${at * 100}%`);
    if (time.current) time.current.textContent = `${clock(v.currentTime)} / ${clock(v.duration)}`;
  };

  // Every frame while playing, so the bar glides rather than ticks.
  useEffect(() => {
    paint();
    if (!playing) return;
    let id = requestAnimationFrame(function tick() {
      paint();
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [playing]);

  const toggle = () => {
    const v = ref.current;
    held.current = !v.paused;
    setStopped(held.current);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const seek = (e) => {
    const v = ref.current;
    if (!v.duration) return;
    v.currentTime = Math.min(Number(e.target.value) * v.duration, v.duration - 0.05);
    paint();
  };

  const faster = () => {
    const n = (speed + 1) % SPEEDS.length;
    setSpeed(n);
    ref.current.playbackRate = SPEEDS[n];
  };

  return (
    <>
      <video
        ref={ref}
        src={asset(`work/${slug}/${item.video}.mp4`)}
        poster={asset(`work/${slug}/${item.video}.webp`)}
        width={item.w}
        height={item.h}
        aria-label={item.alt}
        muted={muted}
        loop
        playsInline
        preload={first ? "auto" : "metadata"}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={paint}
        onSeeked={paint}
      />
      <div className="bar" data-stay={first || stopped || undefined}>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
          <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1 11 6l-8.5 5z" />}
          </svg>
        </button>
        <input ref={bar} type="range" min="0" max="1" step="0.001" defaultValue="0" onInput={seek} aria-label="Position in the video" />
        <span ref={time} className="time" />
        <button type="button" onClick={faster} aria-label={`Speed, now ${SPEEDS[speed]} times`}>
          {SPEEDS[speed]}×
        </button>
        {item.sound && (
          <button type="button" onClick={() => setMuted((m) => !m)}>
            {muted ? "Sound on" : "Sound off"}
          </button>
        )}
      </div>
    </>
  );
}
