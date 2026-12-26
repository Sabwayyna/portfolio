"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import Rail from "./Rail";
import RingIcon from "./RingIcon";
import { boxOf, calm, carrying, drop, land, lift, trip } from "@/lib/handoff";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Wraps a project page (or About, with no slug). Lands the travelling picture
 * on the lead piece, and sends it back to the carousel on the way out.
 */
export default function Shell({ slug, cell, current, children }) {
  const root = useRef(null);
  const leaving = useRef(false);
  const router = useRouter();

  useIsoLayoutEffect(() => {
    leaving.current = false;
    if (cell !== undefined) trip.cell = cell;
    trip.seen = true;
    if (!carrying()) {
      if (trip.fade) {
        window.scrollTo(0, 0);
        gsap.fromTo(root.current.querySelector("main"), { opacity: 0 }, { opacity: 1, duration: 0.35, clearProps: "opacity" });
      }
      trip.fade = false;
      return;
    }
    trip.fade = false;
    const lead = root.current.querySelector("[data-lead]");
    if (!lead) return drop();
    window.scrollTo(0, 0);
    const rest = root.current.querySelectorAll("[data-fade]");
    gsap.set(lead, { opacity: 0 });
    gsap.fromTo(rest, { opacity: 0 }, { opacity: 1, duration: 0.45, delay: 0.35, clearProps: "opacity" });
    land(boxOf(lead), { fadeOut: 0.3, onLand: () => gsap.set(lead, { clearProps: "opacity" }) });
    return () => {
      gsap.killTweensOf(rest);
      gsap.set([lead, ...rest], { clearProps: "opacity" });
    };
  }, [slug, cell]);

  // The left column stays put; the page beside it fades, then the next one
  // takes over.
  const leave = (href) => {
    leaving.current = true;
    trip.fade = href !== "/";
    gsap.to(root.current.querySelector("main"), {
      opacity: 0,
      duration: 0.22,
      onComplete: () => router.push(href),
    });
  };

  const home = () => {
    if (leaving.current) return;
    if (calm()) return router.push("/");
    const lead = root.current.querySelector("[data-lead]");
    if (lead && slug) {
      const box = boxOf(lead);
      const seen = box.top + box.height > window.innerHeight * 0.2;
      if (!seen) {
        // Scrolled past it: bring the picture back to the middle first.
        box.width = Math.min(window.innerWidth * 0.7, window.innerHeight * 1.05);
        box.height = box.width / 1.5;
        box.left = (window.innerWidth - box.width) / 2;
        box.top = (window.innerHeight - box.height) / 2;
      }
      lift(slug, box, 0.18);
    }
    leave("/");
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !document.fullscreenElement) home();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // One listener for the links that should move rather than jump.
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    const a = e.target.closest("a");
    if (!a) return;
    if (a.dataset.home !== undefined) {
      e.preventDefault();
      home();
    } else if (a.closest(".rail") && !a.target && !leaving.current && !calm()) {
      e.preventDefault();
      if (a.pathname !== window.location.pathname) leave(a.dataset.to ?? a.getAttribute("href").replace(process.env.NEXT_PUBLIC_BASE_PATH || "", ""));
    }
  };

  return (
    <div className="page" ref={root} onClickCapture={onClick}>
      <Rail current={current} cell={cell} />
      <main>{children}</main>
      <button type="button" className="pill" onClick={home}>
        <RingIcon />
        All projects
      </button>
    </div>
  );
}
