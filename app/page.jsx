import { Controls, Enquiry } from "./Enquiry";
import Slider from "./Slider";
import HeroBg from "./HeroBg";
import Logo from "./Logo";
import Testimonials from "./Testimonials";
import Concerns from "./Concerns";
import { phone, phoneLink, address } from "./clinic";

const services = [
  ["General Dentistry", "general", "Check-ups, scaling & polishing, fillings, root canal treatment and gum care for every age.", "From check-up to cleaning in one visit"],
  ["Dental Implants", "implant", "Permanent, natural-looking replacement for missing teeth, planned with digital scans.", "Single tooth to full-mouth solutions"],
  ["Braces & Clear Aligners", "aligners", "Metal, ceramic and invisible aligners to straighten teeth at any age.", "Free alignment assessment"],
  ["Cosmetic Dentistry", "cosmetic", "Whitening, veneers, bonding and complete smile design tailored to your face.", "Look-before-you-commit smile preview"],
];

const specialties = [
  ["Braces & Clear Aligners", "aligners", "Precision smile alignment with metal, ceramic or invisible aligners, planned digitally.", "50% 50%"],
  ["Smile Design & Veneers", "veneers", "Porcelain veneers and shade-matched smile makeovers designed around your face.", "50% 45%"],
  ["Root Canal Treatment", "root-canal", "Comfort-focused endodontic care that saves your natural tooth.", "60% 40%"],
  ["Dental Implants", "implants", "Permanent, natural-looking replacement for missing teeth built for longevity.", "50% 55%"],
];

const stats = [
  ["7 days", "open every week"],
  ["8 am – 8 pm", "flexible hours"],
  ["All ages", "kids to grandparents"],
  ["Written", "estimate before treatment"],
];

const tech = [
  ["Digital X-ray (RVG)", "Low-radiation imaging that shows results instantly."],
  ["3D intraoral scanner", "No messy moulds — a quick scan of your teeth."],
  ["Painless anaesthesia", "Gentle numbing techniques so you stay comfortable."],
  ["Sterilised instruments", "Hospital-grade sterilisation and single-use items."],
];

const steps = [
  ["Book in minutes", "Fill the form or call. We will find a time that fits your day."],
  ["Examination & scan", "Your dentist checks your teeth and explains what they see, in plain language."],
  ["Plan & estimate", "You get options, timelines and an itemised written estimate — no pressure."],
  ["Treatment & follow-up", "Gentle treatment, clear aftercare and reminders for check-ups."],
];

const concerns = [
  "Tooth pain or sensitivity",
  "Bleeding or swollen gums",
  "Chipped, cracked or missing tooth",
  "Crowded teeth or gaps",
  "Stains and yellowing",
  "Bad breath that won't go away",
];

const questions = [
  ["How much does dental treatment cost?", "It depends on the procedure and materials. After your examination you will receive an itemised written estimate so you can decide with full clarity."],
  ["Is the treatment painful?", "We use topical and local anaesthesia and gentle techniques. Most patients are surprised at how comfortable their visit is. Anxious patients can tell us and we will go at your pace."],
  ["What should I bring to my first visit?", "Any recent dental X-rays or reports, and a list of medicines you take. Questions are welcome too!"],
  ["Can I bring my child?", "Yes. Mention your child's age when booking so we can plan a calm, child-friendly visit."],
  ["How do I book an appointment?", "Use the booking form, call us or message on WhatsApp. Your appointment is confirmed once you agree on a time with our team."],
  ["When is the clinic open?", "Every day from 8 am to 8 pm IST. Please call to confirm availability for your preferred slot."],
];

function Heading({ tag, title, text }) {
  return (
    <div className="heading">
      <span className="eyebrow">{tag}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main id="home">
      <Controls />

      <section className="hero">
        <HeroBg />
        <div className="wrap hero-grid">
          <div className="intro">
            <span className="pill">&#10022; Trusted family dentistry in Delhi NCR</span>
            <h1>
              Healthy teeth. <br />
              A smile you&rsquo;ll love <span>showing off.</span>
            </h1>
            <p>
              From routine check-ups to implants, aligners and complete smile makeovers — gentle, honest dental care for your whole family, under one roof.
            </p>
            <div className="actions">
              <a className="action" href="#consult">
                Book Free Consultation
              </a>
              <a className="action ghost" href={phoneLink}>
                &#128222; Call {phone}
              </a>
            </div>
            <ul className="trust">
              <li>Personalised plans</li>
              <li>Gentle, anxiety-friendly</li>
              <li>Upfront pricing</li>
              <li>Sterilised care</li>
            </ul>
          </div>
          <div id="consult">
            <Enquiry />
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          {stats.map(([a, b]) => (
            <div key={a}>
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>

      <section id="services" className="block warm">
        <div className="wrap">
          <Heading tag="Common dental concerns" title="Are you facing any of these?" />
          <Concerns />
        </div>
      </section>

      <section id="specialties" className="block">
        <div className="wrap">
          <Heading tag="Treatments" title="Our key dental specialties" text="Focused clinical care, planned around your comfort and your goals." />
          <div className="cards">
            {specialties.map(([name, img, text, pos]) => (
              <article key={name}>
                <div className="sp-img">
                  <img src={"/specialties/" + img + ".jpg"} alt={name} loading="lazy" style={{ objectPosition: pos }} />
                </div>
                <div className="body">
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <a href="#consult">Learn more &rarr;</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="block tinted">
        <div className="wrap split">
          <div className="ba" style={{ "--split": "50%" }}>
            <img src="/assets/6b22b7a68b7ad97415a77eda_smile-before.webp" alt="Smile before treatment" loading="lazy" />
            <div className="ba-after">
              <img src="/assets/6b22b7a614b5a3fee29c0052_smile-after.webp" alt="Smile after treatment" loading="lazy" />
            </div>
            <span className="tag l">Before</span>
            <span className="tag r">After</span>
            <i className="handle" aria-hidden="true">&#8596;</i>
            <Slider />
          </div>
          <div className="text">
            <span className="eyebrow">Smile makeovers</span>
            <h2 className="left">See what a confident smile can look like</h2>
            <p>
              Drag the slider to compare. Every smile design starts with a conversation about what you want to change, followed by a preview so you know what to expect.
            </p>
            <ul className="ticks soft">
              <li>Whitening &amp; stain removal</li>
              <li>Porcelain veneers &amp; bonding</li>
              <li>Gap closure &amp; alignment</li>
            </ul>
            <a className="action" href="#consult">
              Plan my smile
            </a>
            <small className="note">Illustrative image. Results vary from person to person.</small>
          </div>
        </div>
      </section>

      <section id="team" className="block">
        <div className="wrap split rev">
          <div className="photo">
            <img src="/team-india.jpg" alt="Dentist treating a patient in a dental clinic" loading="lazy" style={{ objectPosition: "50% 35%" }} />
            <div className="badge">
              <b>Clinical team</b>
              <span>General, implant &amp; cosmetic care</span>
            </div>
          </div>
          <div className="text">
            <span className="eyebrow">Our team</span>
            <h2 className="left">Dentists who listen first</h2>
            <p>
              Tell us what brings you in and what you would like to change. Your dentist will examine your teeth, explain the options and walk you through costs and timing before you decide.
            </p>
            <div className="chips">
              {["Preventive care", "Implantology", "Orthodontics", "Cosmetic dentistry", "Paediatric dentistry", "Endodontics"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <a className="action" href="#consult">
              Meet us at your visit
            </a>
          </div>
        </div>
      </section>

      <section className="block dark">
        <div className="wrap">
          <Heading tag="Technology & safety" title="Modern equipment. Strict hygiene." />
          <div className="tech">
            {tech.map(([t, d]) => (
              <div key={t}>
                <b>{t}</b>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="block">
        <div className="wrap">
          <Heading tag="Your visit" title="What to expect, step by step" />
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span>{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block tinted">
        <div className="wrap split">
          <img className="rounded" src="/visit-india.jpg" loading="lazy" alt="Doctor examining a patient during a check-up" style={{ objectPosition: "50% 30%" }} />
          <div className="text">
            <span className="eyebrow">Dental concerns</span>
            <h2 className="left">When should you see a dentist?</h2>
            <p>Don&rsquo;t wait for pain. If you notice any of these, book a check-up:</p>
            <ul className="ticks soft two-col">
              {concerns.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a className="action" href="#consult">
              Request a consultation
            </a>
          </div>
        </div>
      </section>

      <section id="stories" className="block">
        <div className="wrap">
          <Heading tag="Patient stories" title="Trusted by smiles across Delhi NCR" text="What our patients say about their visit." />
          <Testimonials />
        </div>
      </section>

      <section id="faq" className="block">
        <div className="wrap narrow">
          <Heading tag="FAQs" title="Questions patients often ask" />
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Ready for a healthier smile?</h2>
          <p>Book your consultation today — we will take it from there.</p>
          <div className="actions center">
            <a className="action light" href="#consult">
              Book appointment
            </a>
            <a className="action ghost light" href={phoneLink}>
              Call {phone}
            </a>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap foot">
          <div>
            <div className="brand light">
              <Logo tagline={false} />
            </div>
            <p>Gentle, transparent family and cosmetic dentistry in Delhi NCR.</p>
          </div>
          <div>
            <h4>Visit us</h4>
            <p>{address}</p>
            <p>Open every day, 8 am – 8 pm IST</p>
          </div>
          <div>
            <h4>Get in touch</h4>
            <p>
              <a href={phoneLink}>{phone}</a>
            </p>
            <p>
              <a href="mailto:hello@halodental.com">hello@halodental.com</a>
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <p><a href="#services">Treatments</a></p>
            <p><a href="#team">Our team</a></p>
            <p><a href="#faq">FAQs</a></p>
          </div>
        </div>
        <div className="wrap legal">&copy; {new Date().getFullYear()} Halo Dental</div>
      </footer>
    </main>
  );
}
