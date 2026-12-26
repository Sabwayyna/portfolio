"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Carousel from "./Carousel";
import SiteNav from "./SiteNav";
import { PROJECTS } from "@/content/projects";
import { asset } from "@/lib/asset";

/**
 * The ring on landscape screens, a plain scrolling list on phones, upright
 * tablets and wherever WebGL is not available.
 */
export default function Home() {
  const [wide, setWide] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 641px) and (min-aspect-ratio: 1/1)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className={failed ? "home home-plain" : "home"}>
      <SiteNav current="home" />
      <h1 className="sr-only">Sabrina Wu, design portfolio</h1>
      {wide && !failed && <Carousel onFail={() => setFailed(true)} />}
      <ul className="stack">
        {PROJECTS.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}/`}>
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
