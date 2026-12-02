"use client";
import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; title: string; caption: string; project: string; href?: string };

export default function InteractionClip({ src, poster, title, caption, project, href }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // poster only
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const body = (
    <figure className="clip">
      <div className="clip__media">
        <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={`${title}: ${caption}`} />
      </div>
      <figcaption>
        <span className="clip__project">{project}</span>
        <strong className="clip__title">{title}</strong>
        <span className="clip__caption">{caption}</span>
      </figcaption>
    </figure>
  );
  return href ? <a className="clip__link" href={href}>{body}</a> : body;
}
