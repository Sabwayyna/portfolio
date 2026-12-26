"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import Carousel from "./Carousel";
import Rail from "./Rail";
import { PROJECTS } from "@/content/projects";
import { SITE } from "@/content/site";
import { asset } from "@/lib/asset";
import { boxOf, calm, land, lift, trip } from "@/lib/handoff";

const WIDE = "(min-width: 641px) and (min-aspect-ratio: 1/1)";

/**
 * The ring on landscape screens, a plain scrolling list on phones, upright
 * tablets and wherever WebGL is not available.
 */
export default function Home() {
  const [wide, setWide] = useState(false);
  const [failed, setFailed] = useState(false);
  const list = useRef(null);
  const railList = useRef(null);
  const railItems = useRef([]);
  // Titles wait for the opening, unless it has already been seen.
  const [waiting] = useState(() => !trip.seen);
  const router = useRouter();

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);

    // Back from a project on a phone: return to its place in the list.
    if (!mq.matches && trip.cell >= 0) {
      const img = list.current.children[trip.cell].querySelector("img");
      img.scrollIntoView({ block: "center", behavior: "instant" });
      land(boxOf(img));
    }
    return () => mq.removeEventListener("change", update);
  }, []);

  const open = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm()) return;
    e.preventDefault();
    lift(slug, boxOf(e.currentTarget.querySelector("img")));
    gsap.to(list.current, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => router.push(`/work/${slug}/`),
    });
  };

  return (
    <div className={failed ? "home home-plain" : "home"}>
      <Rail current="home" listRef={railList} itemsRef={railItems} waiting={waiting && !failed} />
      <h1 className="sr-only">{SITE.welcome}</h1>
      {wide && !failed && <Carousel onFail={() => setFailed(true)} listRef={railList} itemsRef={railItems} />}
      <ul className="stack" ref={list}>
        {PROJECTS.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}/`} onClick={(e) => open(e, p.slug)}>
              <img src={asset(`cards/${p.slug}.webp`)} alt="" width="1200" height="800" loading="lazy" />
              <span>{p.name}</span>
              <span>{p.medium}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
