"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ".:+x*#";
const REACH = 46; // px the field spills past the picture
const CELL = 12;

const noise = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * A quiet echo of the carousel: pointing at the picture lets a thin field of
 * characters drift out from behind its edge, denser nearest the cursor.
 */
export default function Portrait(props) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let on = false;
    let amount = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    const at = { x: 0, y: 0, tx: 0, ty: 0 };

    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      if (!still) time += dt;
      amount += ((on ? 1 : 0) - amount) * (1 - Math.pow(on ? 0.94 : 0.9, dt * 60));
      at.x += (at.tx - at.x) * (1 - Math.pow(0.88, dt * 60));
      at.y += (at.ty - at.y) * (1 - Math.pow(0.88, dt * 60));

      const w = box.clientWidth;
      const h = box.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const W = Math.round((w + REACH * 2) * dpr);
      const H = Math.round((h + REACH * 2) * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      ctx.setTransform(dpr, 0, 0, dpr, REACH * dpr, REACH * dpr);
      ctx.clearRect(-REACH, -REACH, w + REACH * 2, h + REACH * 2);
      ctx.font = "600 9px ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#0a0a0a";

      const corner = parseFloat(getComputedStyle(box.querySelector("img")).borderTopLeftRadius) || 0;
      const n = Math.ceil(REACH / CELL);
      for (let j = -n; j * CELL < h + REACH; j++) {
        for (let i = -n; i * CELL < w + REACH; i++) {
          const seed = noise(i, j);
          // Each character drifts a little way out, fades, and starts again.
          const life = (seed * 7 + time * (0.1 + seed * 0.08)) % 1;
          const cx = (i + 0.5) * CELL;
          const cy = (j + 0.5) * CELL;
          const qx = Math.abs(cx - w / 2) - w / 2 + corner;
          const qy = Math.abs(cy - h / 2) - h / 2 + corner;
          const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - corner;
          if (d < 2 || d > REACH - 6) continue;
          const fall = 1 - d / (REACH - 6);
          const toMouse = Math.hypot(cx - at.x, cy - at.y);
          const near = Math.max(0, 1 - toMouse / (Math.max(w, h) * 0.75));
          if (noise(i + 53, j + 17) > 0.16 + fall * 0.5) continue;
          const a = amount * fall * Math.sin(life * Math.PI) * (0.08 + near * 0.6);
          if (a < 0.012) continue;
          const out = life * 7;
          const ox = Math.max(qx, 0) * Math.sign(cx - w / 2);
          const oy = Math.max(qy, 0) * Math.sign(cy - h / 2);
          const len = Math.hypot(ox, oy) || 1;
          ctx.globalAlpha = a;
          ctx.fillText(
            GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(fall * 4 + seed * 2))],
            cx + (ox / len) * out,
            cy + (oy / len) * out,
          );
        }
      }
      ctx.globalAlpha = 1;
      frame = on || amount > 0.01 ? requestAnimationFrame(draw) : 0;
      if (!frame) ctx.clearRect(-REACH, -REACH, w + REACH * 2, h + REACH * 2);
    };

    const move = (e) => {
      const r = box.getBoundingClientRect();
      at.tx = e.clientX - r.left;
      at.ty = e.clientY - r.top;
      if (!on && amount < 0.02) {
        at.x = at.tx;
        at.y = at.ty;
      }
      on = true;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const leave = () => {
      on = false;
    };
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="portrait">
      <canvas ref={canvasRef} aria-hidden="true" style={{ inset: -REACH, width: `calc(100% + ${REACH * 2}px)`, height: `calc(100% + ${REACH * 2}px)` }} />
      <img {...props} />
    </div>
  );
}
