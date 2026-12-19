"use client";
import { useState, useRef, useEffect } from "react";
import { phone, phoneLink } from "./clinic";
import Logo from "./Logo";

const treatments = [
  "General check-up & cleaning",
  "Dental implants",
  "Braces / clear aligners",
  "Teeth whitening",
  "Veneers & smile makeover",
  "Root canal / tooth pain",
  "Child dentistry",
  "Not sure yet",
];

export function Enquiry({ compact = false }) {
  const [state, set] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (state === "saving") return;
    const form = e.currentTarget;
    set("saving");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) throw Error();
      form.reset();
      set("saved");
    } catch {
      set("error");
    }
  }
  return (
    <div className="enquiry">
      <span className="eyebrow">Free first consultation</span>
      <h3>Book your appointment</h3>
      {!compact && (
        <p>Share your details and our care team will call you within 30 minutes during clinic hours.</p>
      )}
      {state === "saved" ? (
        <div role="status" className="thanks">
          <div className="tick">&#10003;</div>
          <b>Request received!</b>
          <p>We will call you shortly to confirm a convenient time.</p>
          <button className="action" onClick={() => set("")}>
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <input type="hidden" name="RequestType" value="Consultation" />
          <label>
            Full name
            <input name="Name" placeholder="e.g. Rohan Mehta" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            Mobile number
            <input
              type="tel"
              name="Phone"
              placeholder="98765 43210"
              autoComplete="tel"
              required
              pattern="(\+91[ ]?)?[6-9][0-9]{9}"
              title="Enter a 10-digit Indian mobile number, optionally starting with +91"
            />
          </label>
          <label>
            <span>Email <em>(optional)</em></span>
            <input type="email" name="Email" placeholder="you@email.com" autoComplete="email" maxLength={254} />
          </label>
          <label>
            Treatment needed
            <select name="Treatment" defaultValue="">
              <option value="" disabled>
                Select a treatment
              </option>
              {treatments.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <div className="two">
            <label>
              Preferred date
              <input type="date" name="Preferred Day" min={new Date().toISOString().slice(0, 10)} />
            </label>
            <label>
              Preferred time
              <select name="Preferred Time" defaultValue="Any time">
                {["Any time", "Morning (8-12)", "Afternoon (12-4)", "Evening (4-8)"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
          </div>
          {state === "error" && (
            <span role="alert" className="err">
              Could not save your details. Please try again or call {phone}.
            </span>
          )}
          <button className="action full" disabled={state === "saving"}>
            {state === "saving" ? "Sending..." : "Request appointment"}
          </button>
          <small>
            &#128274; Your details stay private. By submitting you agree to be contacted by Halo Dental via call or WhatsApp.
          </small>
        </form>
      )}
      <a className="callnow" href={phoneLink}>
        Prefer to talk? Call {phone}
      </a>
    </div>
  );
}

export function Controls() {
  const modal = useRef(null);
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, set] = useState(false);
  useEffect(() => {
    function update() {
      set(window.scrollY > 600);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [
    ["services", "Concerns"],
    ["specialties", "Treatments"],
    ["results", "Results"],
    ["team", "Our Team"],
    ["visit", "Your Visit"],
    ["faq", "FAQs"],
    ["contact", "Contact"],
  ];
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>&#128205; Delhi NCR &middot; Open every day, 8 am &ndash; 8 pm</span>
          <a href={phoneLink}>&#128222; {phone}</a>
        </div>
      </div>
      <header
        className="site-header"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current.focus();
          }
        }}
      >
        <div className="wrap bar">
          <a className="brand" href="#home" onClick={() => setOpen(false)}>
            <Logo />
          </a>
          <nav aria-label="Main" id="clinic-links" className={open ? "expanded" : ""}>
            {links.map(([id, label]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <button
            className="action small book-btn"
            onClick={() => {
              setOpen(false);
              modal.current.showModal();
            }}
          >
            Book Appointment
          </button>
          <button
            ref={toggle}
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="clinic-links"
            onClick={() => setOpen(!open)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </header>

      <div className={"float-actions" + (scrolled ? " show" : "")}>
        <a className="fab wa" aria-label="WhatsApp us" href={"https://wa.me/" + phoneLink.slice(5).replace("+", "")}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .6l-.4.600-.4.400c-.2.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2 1c.3.100.5.200.5.300.1.100.1.700-.1 1.200Z" />
          </svg>
        </a>
        <a className="fab ph" aria-label="Call the clinic" href={phoneLink}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 2h3l2 6-3 2q2 5 7 7l2-3 6 2v3q0 4-5 3Q5 19 2 7Q1 2 5 2Z" />
          </svg>
        </a>
        <a href="#home" aria-label="Back to top" className="fab up">
          &uarr;
        </a>
      </div>

      <dialog
        ref={modal}
        aria-label="Book an appointment"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button className="close" aria-label="Close" onClick={() => modal.current.close()}>
          &times;
        </button>
        <Enquiry compact />
      </dialog>
    </>
  );
}
