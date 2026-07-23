"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/* ---- pure helpers (seeded PRNG + value noise) ---- */
function hash(ix, iy, seed) {
  let h = (ix * 374761393) ^ (iy * 668265263) ^ (seed * 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const smooth = (t) => t * t * (3 - 2 * t);
function noise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const v00 = hash(ix, iy, seed), v10 = hash(ix + 1, iy, seed);
  const v01 = hash(ix, iy + 1, seed), v11 = hash(ix + 1, iy + 1, seed);
  const sx = smooth(fx), sy = smooth(fy);
  const a = v00 + (v10 - v00) * sx;
  const b = v01 + (v11 - v01) * sx;
  return a + (b - a) * sy;
}

const INK = "rgba(22,24,29,0.55)";
const BLUE = "rgba(31,60,224,0.11)";
const PINK = "rgba(255,77,157,0.12)";

export default function Hero() {
  const canvasRef = useRef(null);
  const [seed, setSeed] = useState(3200); // fixed for SSR; randomized after mount

  // randomize once on mount (avoids hydration mismatch)
  useEffect(() => {
    setSeed(((Math.random() * 9000) | 0) + 1000);
  }, []);

  const redraw = useCallback(() => {
    setSeed(((Math.random() * 9000) | 0) + 1000);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = null, lines = [];

    function buildLines() {
      lines = [];
      const spacing = W < 680 ? 46 : 38;
      const stepLen = 6, maxSteps = W < 680 ? 42 : 62;
      const scale = 0.0016 + (W < 680 ? 0.0006 : 0);
      for (let gy = -spacing; gy < H + spacing; gy += spacing) {
        for (let gx = -spacing; gx < W + spacing; gx += spacing) {
          let px = gx + (hash(gx, gy, seed) - 0.5) * spacing;
          let py = gy + (hash(gy, gx, seed) - 0.5) * spacing;
          const pts = [[px, py]];
          for (let s = 0; s < maxSteps; s++) {
            const n = noise(px * scale * 100, py * scale * 100, seed);
            const ang = n * Math.PI * 3.2 + 0.5;
            px += Math.cos(ang) * stepLen;
            py += Math.sin(ang) * stepLen;
            if (px < -40 || px > W + 40 || py < -40 || py > H + 40) break;
            pts.push([px, py]);
          }
          if (pts.length > 4) lines.push(pts);
        }
      }
      for (let i = lines.length - 1; i > 0; i--) {
        const j = (hash(i, seed, 7) * (i + 1)) | 0;
        const t = lines[i]; lines[i] = lines[j]; lines[j] = t;
      }
    }

    function strokeLine(pts, color, dx, dy, w) {
      ctx.strokeStyle = color; ctx.lineWidth = w;
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(pts[0][0] + dx, pts[0][1] + dy);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0] + dx, pts[k][1] + dy);
      ctx.stroke();
    }
    function drawOne(pts) {
      strokeLine(pts, BLUE, 2.4, 1.6, 1.4);
      strokeLine(pts, PINK, -2.2, -1.4, 1.4);
      strokeLine(pts, INK, 0, 0, 1.05);
    }

    function render() {
      if (raf) cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, W, H);
      buildLines();
      if (reduce) { lines.forEach(drawOne); return; }
      let idx = 0;
      const batch = Math.max(6, (lines.length / 44) | 0);
      (function frame() {
        for (let b = 0; b < batch && idx < lines.length; b++, idx++) drawOne(lines[idx]);
        if (idx < lines.length) raf = requestAnimationFrame(frame);
      })();
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    resize();
    let rt;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(resize, 180); };
    window.addEventListener("resize", onResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("resize", onResize);
    };
  }, [seed]);

  const rev = String(seed).slice(0, 4);

  return (
    <header className="hero" id="top">
      <canvas ref={canvasRef} className="plot" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-eyebrow eyebrow">
          <span>Software Engineer</span><span className="dot" />
          <span>Full-stack Developer</span><span className="dot" />
          <span>Cybersecurity Graduate</span><span className="dot" />
          <span>AI Enthusiast</span><span className="dot" />
          <span>Dallas, TX</span>
        </div>
        <div className="hero-content">
          <div>
            <h1>Engineering <span className="amp">with</span><br />Curiosity.</h1>
            <p className="tagline">
              Building software, exploring ideas, and finding <em>creativity</em> beyond code.
            </p>
          </div>
          <div className="profile-mark">
            <Image
              className="profile-image"
              src="/aditi-mantri-profile.png"
              alt="Portrait of Aditi Mantri"
              fill
              priority
              sizes="(max-width: 760px) 132px, (max-width: 1180px) 15vw, 190px"
            />
            <span className="profile-ring" aria-hidden="true" />
            <span className="profile-caption">Aditi Mantri</span>
          </div>
        </div>
        <div className="hero-cta">
          <a className="btn" href="#work">View selected work <span aria-hidden="true">→</span></a>
          <button
            className="btn ghost"
            type="button"
            onClick={redraw}
            aria-label="Redraw the generative artwork"
          >
            ↻ Redraw the field
          </button>
        </div>
      </div>
      <div className="titleblock" aria-hidden="true">
        <div><span>Sheet</span>PORTFOLIO / 01</div>
        <div><span>Medium</span>JS FLOW FIELD</div>
        <div><span>Drawn by</span>A. MANTRI</div>
        <div><span>Rev</span><span style={{ letterSpacing: ".1em" }}>{rev}</span></div>
      </div>
    </header>
  );
}
