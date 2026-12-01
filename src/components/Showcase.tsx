"use client";
import { useEffect, useRef } from "react";

export type ShowStep = { src: string; title: string; text?: string };

/* Scroll-pinned project showcase. The page stays put while you scroll:
   the frame rises in, then each screen slides up over the last and the text on the left rolls to the next one. */
const INTRO = 0.7;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Showcase({ name, claim, steps, portrait }: { name: string; claim: string; steps: ShowStep[]; portrait?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const imgs = useRef<(HTMLDivElement | null)[]>([]);
  const txt = useRef<(HTMLDivElement | null)[]>([]);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const n = steps.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const t = track.current;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = clamp(-r.top / span);
      const u = p * (n - 1 + INTRO);
      const e = ease(clamp(u / INTRO));
      const f = clamp(u - INTRO, 0, n - 1);
      if (frame.current) frame.current.style.transform = `translate3d(0,${(1 - e) * (portrait ? 4 : 38)}vh,0) scale(${(portrait ? 0.94 : 0.86) + (portrait ? 0.06 : 0.14) * e})`;
      if (head.current) {
        head.current.style.opacity = String(1 - clamp(u / (INTRO * 0.9)));
        head.current.style.transform = `translate3d(0,${-e * 40}px,0)`;
      }
      imgs.current.forEach((el, k) => {
        if (!el || k === 0) return;
        const d = 1 - ease(clamp(f - (k - 1)));
        if (portrait) {
          /* phone stays pinned: the next screen fades in over the last one in the same place */
          el.style.transform = "none";
          el.style.opacity = String(1 - d);
          el.style.boxShadow = "none";
          return;
        }
        el.style.transform = `translate3d(0,${d * 102}%,0)`;
        el.style.boxShadow = d < 0.98 ? "0 -18px 40px -22px rgba(15,27,45,.28)" : "none";
      });
      txt.current.forEach((el, k) => {
        if (!el) return;
        const d = k - f;
        const vis = k === 0 ? clamp(e * 1.4 - 0.2) * (1 - clamp(-d * 2.4 - 0.25)) : 1 - clamp(Math.abs(d) * 2.4 - 0.25);
        el.style.opacity = String(clamp(vis));
        el.style.transform = `translate3d(0,${d * 46}px,0)`;
      });
      if (count.current) count.current.textContent = `${String(Math.round(f) + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      if (bar.current) bar.current.style.transform = `scaleY(${(f / Math.max(1, n - 1)) * 0.98 + 0.02})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n, portrait]);

  return (
    <div className={portrait ? "show portrait" : "show"} ref={track} style={{ height: `${(n - 1 + INTRO) * 78 + 100}vh` }} id="screens" data-sec>
      <div className="show-stage">
        <div className="show-head" ref={head}>
          <h1>{name}</h1>
          <p>{claim}</p>
        </div>
        <div className="show-text">
          {steps.map((s, k) => (
            <div className="show-copy" key={s.src} ref={(el) => { txt.current[k] = el; }}>
              <b>{s.title}</b>
              {s.text ? <p>{s.text}</p> : null}
            </div>
          ))}
        </div>
        <div className={portrait ? "show-frame portrait" : "show-frame"} ref={frame}>
          <div className="show-screen">
            {steps.map((s, k) => (
              <div className="show-img" key={s.src} ref={(el) => { imgs.current[k] = el; }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.title} loading={k < 2 ? "eager" : "lazy"} draggable={false} />
              </div>
            ))}
          </div>
        </div>
        <div className="show-meter" aria-hidden="true">
          <span className="show-bar"><span ref={bar} /></span>
          <span ref={count} className="show-count">01 / {String(n).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}
