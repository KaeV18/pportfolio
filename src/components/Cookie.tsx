"use client";
import { useState } from "react";

export default function Cookie() {
  const [bites, setBites] = useState(0);
  return (
    <button type="button" className="cookie" data-bites={Math.min(bites, 3)}
      onClick={() => setBites((b) => (b >= 3 ? 0 : b + 1))}
      aria-label={bites >= 3 ? "Cookie finished. Click for a new one." : "Take a bite of the cookie"}>
      <svg viewBox="0 0 40 40" width="22" height="22" aria-hidden="true">
        <defs>
          <mask id="bite">
            <rect width="40" height="40" fill="#fff" />
            <circle className="b1" cx="36" cy="6" r="7" fill="#000" />
            <circle className="b2" cx="38" cy="20" r="7" fill="#000" />
            <circle className="b3" cx="30" cy="34" r="8" fill="#000" />
          </mask>
        </defs>
        <g mask="url(#bite)">
          <circle cx="20" cy="20" r="18" fill="#d89b55" />
          <circle cx="13" cy="14" r="2.4" fill="#5a3418" />
          <circle cx="24" cy="12" r="2" fill="#5a3418" />
          <circle cx="17" cy="25" r="2.2" fill="#5a3418" />
          <circle cx="27" cy="24" r="1.8" fill="#5a3418" />
        </g>
      </svg>
    </button>
  );
        }
