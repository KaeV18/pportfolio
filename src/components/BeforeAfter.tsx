"use client";
import { useState } from "react";

type Props = { before: string; after: string; beforeAlt: string; afterAlt: string; label?: string };

export default function BeforeAfter({ before, after, beforeAlt, afterAlt, label = "Compare before and after" }: Props) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="ba">
      <div className="ba__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={afterAlt} className="ba__img" />
        <div className="ba__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={before} alt={beforeAlt} className="ba__img" />
        </div>
        <span className="ba__tag ba__tag--l">Before</span>
        <span className="ba__tag ba__tag--r">After</span>
        <input type="range" min={0} max={100} value={pos} aria-label={label} onChange={(e) => setPos(Number(e.target.value))} className="ba__range" />
        <div className="ba__handle" style={{ left: `${pos}%` }} aria-hidden="true" />
      </div>
    </figure>
  );
}
