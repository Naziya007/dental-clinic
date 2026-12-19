"use client";
import { useEffect, useState } from "react";

const slides = [
  ["/4269693.jpg", "50% 40%"],
  ["/hero-dentist-india.jpg", "50% 40%"],
  ["/3845766.jpg", "50% 35%"],
  ["/6627564.jpg", "50% 45%"],
  ["/6812520.jpg", "50% 50%"],
];

export default function HeroBg() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <div className="hero-bg" aria-hidden="true">
      {slides.map(([src, pos], n) => (
        <img
          key={src}
          src={src}
          alt=""
          className={n === i ? "on" : ""}
          style={{ objectPosition: pos }}
          loading={n === 0 ? "eager" : "lazy"}
        />
      ))}
      <div className="hero-dots" role="group" aria-label="Background photos">
        {slides.map(([src], n) => (
          <button
            key={src}
            className={n === i ? "on" : ""}
            aria-label={"Show photo " + (n + 1)}
            aria-current={n === i}
            onClick={() => {
              setI(n);
              setPaused(true);
            }}
          />
        ))}
      </div>
    </div>
  );
}
