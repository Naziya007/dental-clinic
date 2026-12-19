"use client";
import { useRef, useState, useEffect } from "react";

// Photos live in /public/concerns. Sources: Pexels (free licence) and Wikimedia Commons (CC0, gingivitis).
const items = [
  { t: "Tooth Pain", img: "tooth-pain", pos: "50% 30%", icon: "M12 3v4M8 5l1.500 3M16 5l-1.500 3M12 21c-3-2-5-5-5-8a5 5 0 0 1 10 0c0 3-2 6-5 8Z" },
  { t: "Bleeding Gums", img: "bleeding-gums", pos: "50% 60%", icon: "M13 2l-8 11h6l-1 9 8-11h-6l1-9Z" },
  { t: "Sensitive Teeth", img: "sensitive-teeth", pos: "50% 40%", icon: "M12 3v18M4 7.500l16 9M20 7.500l-16 9" },
  { t: "Tooth Decay & Cavities", img: "tooth-decay", pos: "50% 55%", icon: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20ZM8 12l3 3 5-6" },
  { t: "Missing Teeth", img: "missing-teeth", pos: "50% 50%", icon: "M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5l8-3Z" },
  { t: "Crooked or Gapped Teeth", img: "crooked-teeth", pos: "50% 55%", icon: "M3 12q4.500-8 9 0t9 0" },
  { t: "Stained or Yellow Teeth", img: "stained-teeth", pos: "50% 60%", icon: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" },
];

export default function Concerns() {
  const rail = useRef(null);
  const [edge, setEdge] = useState({ l: true, r: false });
  function measure() {
    const el = rail.current;
    if (!el) return;
    setEdge({ l: el.scrollLeft < 8, r: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }
  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);
  const move = (d) => {
    const el = rail.current;
    el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 20) * 2, behavior: "smooth" });
  };
  return (
    <div className="cn">
      <button className="cn-arrow l" aria-label="Previous concerns" disabled={edge.l} onClick={() => move(-1)}>&#8249;</button>
      <ul className="cn-rail" ref={rail} onScroll={measure}>
        {items.map((it) => (
          <li key={it.t}>
            <a href="#consult" className="cn-card">
              <div className="cn-art">
                <img src={"/concerns/" + it.img + ".jpg"} alt={it.t} loading="lazy" style={{ objectPosition: it.pos }} />
                <i className="cn-ico" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={it.icon} />
                  </svg>
                </i>
              </div>
              <b>{it.t}</b>
              <span>Learn solutions &rarr;</span>
            </a>
          </li>
        ))}
      </ul>
      <button className="cn-arrow r" aria-label="Next concerns" disabled={edge.r} onClick={() => move(1)}>&#8250;</button>
      <p className="cn-note">Stop living with dental problems. Most can be treated comfortably, and early.</p>
    </div>
  );
}
