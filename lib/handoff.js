import gsap from "gsap";
import { asset } from "@/lib/asset";

/**
 * The picture that travels between pages. One page lifts it off a card, the
 * next page lands it, so opening and closing a project is one movement.
 */
let el = null;
let failsafe = 0;

// Which project was open last, and whether the opening has already played.
export const trip = { cell: -1, seen: false, fade: false };

export const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const carrying = () => Boolean(el);

export function drop() {
  clearTimeout(failsafe);
  if (el) {
    gsap.killTweensOf(el);
    el.remove();
  }
  el = null;
}

/** box: { left, top, width, height, radius, rotate (degrees) } */
export function lift(slug, box, fadeIn = 0) {
  drop();
  el = document.createElement("div");
  el.className = "handoff";
  el.style.backgroundImage = `url("${asset(`cards/${slug}.webp`)}")`;
  document.body.appendChild(el);
  gsap.set(el, {
    left: box.left,
    top: box.top,
    width: box.width,
    height: box.height,
    borderRadius: box.radius ?? 0,
    rotation: box.rotate ?? 0,
  });
  if (fadeIn) gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: fadeIn });
  // Never strand anyone behind it if the next page does not arrive.
  failsafe = setTimeout(drop, 6000);
}

export function land(box, { fadeOut = 0, onLand } = {}) {
  if (!el) return onLand?.();
  const mine = el;
  gsap.to(mine, {
    left: box.left,
    top: box.top,
    width: box.width,
    height: box.height,
    borderRadius: box.radius ?? 0,
    rotation: 0,
    duration: 0.75,
    ease: "power3.inOut",
    onComplete: () => {
      onLand?.();
      if (mine !== el) return;
      if (!fadeOut) return drop();
      gsap.to(mine, { opacity: 0, duration: fadeOut, onComplete: drop });
    },
  });
}

export const boxOf = (node) => {
  const r = node.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    radius: getComputedStyle(node).borderTopLeftRadius,
  };
};
