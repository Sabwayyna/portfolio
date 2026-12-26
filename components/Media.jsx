"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

function Video({ slug, item, first }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);

  // Plays only while on screen, and not at all for people who have asked
  // their device for less motion: they get a play button instead.
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setStill(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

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
        controls={still}
        loop
        playsInline
        preload={first ? "auto" : "metadata"}
      />
      {item.sound && !still && (
        <button type="button" onClick={() => setMuted((m) => !m)}>
          {muted ? "Turn sound on" : "Turn sound off"}
        </button>
      )}
    </>
  );
}

export default function Media({ slug, item, first }) {
  if (item.youtube) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${item.youtube}?rel=0`}
        title={item.alt}
        width="1600"
        height="900"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  if (item.video) return <Video slug={slug} item={item} first={first} />;
  return (
    <img
      src={asset(`work/${slug}/${item.src}`)}
      alt={item.alt}
      width={item.w}
      height={item.h}
      loading={first ? "eager" : "lazy"}
    />
  );
}
