"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/content/site";

const Cup = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10h13v3.5a5.5 5.5 0 0 1-5.5 5.5h-2A5.5 5.5 0 0 1 4 13.5Z" />
    <path d="M17 11.5h1.2a2.3 2.3 0 0 1 0 4.6H16.6" />
    <path d="M8 3.5c-.9 1 .9 1.8 0 2.8M12 3.5c-.9 1 .9 1.8 0 2.8" />
  </svg>
);

/* "Buy me a chai" via UPI: a pill in the sidebar that opens a small card with a QR (desktop),
   a button that opens the UPI app (phones) and the UPI ID with copy. */
export default function Coffee() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { upiId, upiName } = site.coffee;
  const link = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&cu=INR`;

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(upiId); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <button type="button" className="coffee" onClick={() => setOpen(true)}>
        <Cup /> Buy me a chai
      </button>
      {open ? createPortal(
        <div className="coffee-back" onClick={() => setOpen(false)} role="presentation">
          <div className="coffee-card" role="dialog" aria-modal="true" aria-label="Buy me a chai" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="coffee-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
            <h3>Buy me a chai</h3>
            <p>{site.coffee.note}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="coffee-qr" src="/images/upi-qr.svg" alt={`UPI QR for ${upiId}`} width={168} height={168} />
            <a className="coffee-open" href={link}>Open in UPI app</a>
            <button type="button" className="coffee-id" onClick={copy}>
              <span>{upiId}</span><em>{copied ? "Copied" : "Copy"}</em>
            </button>
          </div>
        </div>,
        document.body
      ) : null}
    </>
  );
}
