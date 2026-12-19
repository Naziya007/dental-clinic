"use client";
import { phone } from "./clinic";

import { useRef, useState } from "react";

export default function Consultation() {
  const drawer = useRef(null);
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (state === "saving") return;
    setState("saving");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) throw Error();
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  }
  return (
    <>
      <button
        type="button"
        className="consult-tab"
        aria-haspopup="dialog"
        onClick={() => drawer.current.showModal()}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11a9 9 0 0 1-13 8l-5 2 1-5A9 9 0 1 1 21 11Z" />
          <path d="M8 10h8m-8 4h5" />
        </svg>
        Get Consultant
      </button>
      <dialog
        ref={drawer}
        aria-labelledby="consult-title"
        className="consult-panel"
        onClick={(e) => {
          if (
            e.target === drawer.current &&
            e.clientX < drawer.current.getBoundingClientRect().left
          )
            drawer.current.close();
        }}
        onClose={() => {
          if (state === "done") setState("idle");
        }}
      >
        <div className="flex min-h-full flex-col px-6 py-7 sm:p-10">
          <div className="mb-9 flex items-center justify-between">
            <span className="eyebrow is-neon">
              <span className="eyebrow_dot" />
              Halo Dental Studio
            </span>
            <button
              type="button"
              aria-label="Close consultation"
              className="consult-close"
              onClick={() => drawer.current.close()}
            >
              &times;
            </button>
          </div>
          <h2
            id="consult-title"
            className="m-0 text-[40px] font-bold leading-[1.05] tracking-tight text-white sm:text-5xl"
          >
            {state === "done" ? (
              <>
                Request <span className="text-style-serif is-hero">saved.</span>
              </>
            ) : (
              <>
                Talk to a{" "}
                <span className="text-style-serif is-hero">dentist.</span>
              </>
            )}
          </h2>
          {state === "done" ? (
            <div role="status">
              <p className="my-6 text-slate-200">
                Your consultation request is pending confirmation.
              </p>
              <button
                className="button is-neon"
                onClick={() => drawer.current.close()}
              >
                Done &check;
              </button>
            </div>
          ) : (
            <form className="mt-4 grid gap-5" onSubmit={submit}>
              <p className="mb-2 text-base text-slate-300">
                Leave your details to request a call from our team.
              </p>
              <input type="hidden" name="RequestType" value="Consultation" />
              <label>
                Full name
                <input
                  name="Name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  pattern=".*\S.*"
                  maxLength={100}
                />
              </label>
              <label>
                Phone number
                <input
                  name="Phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={phone}
                  required
                  maxLength={30}
                  pattern="(?=(?:[^0-9]*[0-9]){7})[0-9 +.\(\)\-]+"
                  title="Enter a phone number with at least seven digits"
                />
              </label>
              <label>
                Interested in
                <select name="Treatment">
                  {[
                    "General consultation",
                    "Dental implants",
                    "Clear aligners",
                    "Veneers",
                    "Whitening",
                    "Kids dentistry",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                Preferred call time
                <select name="Preferred Time">
                  {["Any time", "Morning", "Afternoon", "Evening"].map(
                    (item) => (
                      <option key={item}>{item}</option>
                    ),
                  )}
                </select>
              </label>
              {state === "error" && (
                <div role="alert" className="text-red-200">
                  Could not save your request. Check your details and try again.
                </div>
              )}
              <button
                className="button is-neon mt-2 w-full justify-between"
                disabled={state === "saving"}
              >
                {state === "saving" ? "Saving..." : "Request a call"}
                <span className="button_icon is-dark">&rarr;</span>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
