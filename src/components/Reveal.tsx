"use client";
import { useEffect, useRef } from "react";

/* Fades + lifts its child into view once, when scrolled to. */
export default function Reveal({ children, delay = 0, className = "", instant = false }: { children: React.ReactNode; delay?: number; className?: string; instant?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || instant) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [instant]);
  if (instant) return <div className={className}>{children}</div>;
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
