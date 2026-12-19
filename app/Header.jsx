"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
export default function Header() {
  const [open, set] = useState(false),
    path = usePathname();
  return (
    <header className="navbar_component px-[5%]">
      <div className="navbar_inner relative mx-auto max-w-[80rem]">
        <Link href="/" onClick={() => set(false)} className="navbar_logo-link">
          <img
            className="navbar_logo-mark"
            src="/assets/6b22b78a76829bab5d4be09f_logo-mark.svg"
            alt=""
          />
          <div className="navbar_logo-text">
            Halo<span className="navbar_logo-tag">DENTAL STUDIO</span>
          </div>
        </Link>
        <nav
          className={
            open
              ? "absolute inset-x-0 top-full mt-2 flex flex-col gap-4 rounded-2xl bg-slate-950 p-6 text-white"
              : "hidden xl:flex xl:gap-5"
          }
        >
          {[
            "Home",
            "Treatments",
            "Doctors",
            "Prices",
            "Dental tourism",
            "Blog",
            "Contact",
          ].map((label) => {
            const href =
              label === "Home"
                ? "/"
                : "/" + label.toLowerCase().replace(" ", "-");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => set(false)}
                className={
                  path === href
                    ? "text-cyan-300"
                    : "text-white hover:text-cyan-200"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/contact#book"
          onClick={() => set(false)}
          className="button is-neon is-small"
        >
          Book a visit &rarr;
        </Link>
        <button
          aria-expanded={open}
          aria-label="Menu"
          className="bg-transparent text-xl text-white xl:hidden"
          onClick={() => set(!open)}
        >
          {open ? "\u00d7" : "\u2630"}
        </button>
      </div>
    </header>
  );
}
