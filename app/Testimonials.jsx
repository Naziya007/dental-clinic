"use client";
import { useEffect, useState } from "react";

// SAMPLE CONTENT: names and reviews below are made-up examples to show the design.
// Replace every entry with a real patient's name and review (with their permission)
// and remove the "Sample review" tag in the card before publishing.
const reviews = [
  ["Rohan Mehta", "Root canal treatment", "I was dreading my root canal, but the whole visit was calm and painless. The dentist explained every step and gave me a clear estimate before starting."],
  ["Priya Sharma", "Clear aligners", "The consultation was thorough and the team never rushed me. My aligner plan was explained in detail and the follow-up reminders were really helpful."],
  ["Anita Verma", "Child check-up", "My 6-year-old usually panics at doctors, but the staff were so patient with her. She actually asked when we can go back!"],
  ["Karan Malhotra", "Teeth whitening", "Quick, comfortable and the result was exactly what we discussed. Clean clinic, friendly team and no hidden charges."],
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + reviews.length) % reviews.length);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 7000);
    return () => clearInterval(t);
  }, [paused, i]);
  const [name, treatment, text] = reviews[i];
  return (
    <div
      className="tm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figure className="tm-card" key={i} aria-live="polite">
        <svg className="tm-quote" width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9.5 6C6 7 4 10 4 14v4h6v-6H7c0-2 1-3.500 3-4.200L9.500 6Zm10 0C16 7 14 10 14 14v4h6v-6h-3c0-2 1-3.500 3-4.200L19.500 6Z" />
        </svg>
        <div className="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <blockquote>&ldquo;{text}&rdquo;</blockquote>
        <figcaption>
          <div>
            <b>{name}</b>
            <span>{treatment}</span>
          </div>
          <em>Sample review</em>
        </figcaption>
      </figure>
      <div className="tm-nav">
        <button aria-label="Previous review" onClick={() => go(i - 1)}>&#8249;</button>
        <div className="tm-dots">
          {reviews.map((_, n) => (
            <button key={n} className={n === i ? "on" : ""} aria-label={"Review " + (n + 1)} aria-current={n === i} onClick={() => go(n)} />
          ))}
        </div>
        <button aria-label="Next review" onClick={() => go(i + 1)}>&#8250;</button>
      </div>
    </div>
  );
}
