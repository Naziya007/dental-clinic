"use client";
export default function Slider() {
  return (
    <input
      aria-label="Compare smiles"
      className="ba-range"
      type="range"
      defaultValue="50"
      onChange={(e) =>
        e.target.parentElement.style.setProperty(
          "--split",
          e.target.value + "%",
        )
      }
    />
  );
}
