
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Meet our dentists and specialists - Halo Dental",
};
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header">
        <div className="hero_bg-grid"></div>
        <div className="page-header_halo">
          <div className="hero_ring is-outer is-header"></div>
          <div className="hero_ring is-header"></div>
          <img
            src="/assets/6b22b78a5da824660399ff8c_tooth-hero.svg"
            loading="lazy"
            alt=""
            className="page-header_tooth"
          />
        </div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="page-header_content">
              <div className="eyebrow is-neon">
                <span className="eyebrow_dot"></span>Our doctors
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Specialists who{" "}
                <span className="text-style-serif is-hero">listen</span> first
              </h1>
              <p className="text-size-large is-on-dark">
                Each doctor focuses on one field and trains every year with
                leading dental programs. You always see the same doctor, from the
                first visit to the last.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section_listing">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="listing_wrap">
                <div className="w-dyn-list">
                  <div role="list" className="doctor_list is-four w-dyn-items">
                    <div role="listitem" className="doctor_item w-dyn-item">
                      <a
                        href="/doctor/emily-carter"
                        className="doctor_card w-inline-block"
                      >
                        <div className="doctor_photo-wrap">
                          <img
                            src="/assets/6b22c8b3c847ce2ca2803220_6b22c88b27e7a12b1aca50b0_doctor-emily-carter.webp"
                            loading="lazy"
                            alt="Dr. Emily Carter"
                            className="doctor_photo"
                          />
                          <p className="doctor_badge">
                            4.9 rating - 620 reviews
                          </p>
                        </div>
                        <div className="doctor_body">
                          <h2 className="doctor_name">Dr. Emily Carter</h2>
                          <p className="doctor_role">
                            Implantologist and clinic founder
                          </p>
                          <p className="doctor_bio">
                            15 years and 3,000+ implants placed. Emily plans
                            every case on a 3D model and explains it in plain
                            words before treatment starts.
                          </p>
                          <div className="doctor_meta">
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">15+</p>
                              <p className="doctor_meta-label">years</p>
                            </div>
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">3,000+</p>
                              <p className="doctor_meta-label">implants</p>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="doctor_item w-dyn-item">
                      <a
                        href="/doctor/michael-reed"
                        className="doctor_card w-inline-block"
                      >
                        <div className="doctor_photo-wrap">
                          <img
                            src="/assets/6b22c8b3c847ce2ca2803223_6b22c88b27e7a12b1aca50c5_doctor-michael-reed.webp"
                            loading="lazy"
                            alt="Dr. Michael Reed"
                            className="doctor_photo"
                          />
                          <p className="doctor_badge">
                            Certified aligner provider
                          </p>
                        </div>
                        <div className="doctor_body">
                          <h2 className="doctor_name">Dr. Michael Reed</h2>
                          <p className="doctor_role">Orthodontist</p>
                          <p className="doctor_bio">
                            Aligners and braces for adults and teens, planned
                            digitally so you see the final smile on day one.
                          </p>
                          <div className="doctor_meta">
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">11+</p>
                              <p className="doctor_meta-label">years</p>
                            </div>
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">1,200+</p>
                              <p className="doctor_meta-label">
                                smiles aligned
                              </p>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="doctor_item w-dyn-item">
                      <a
                        href="/doctor/sophia-bennett"
                        className="doctor_card w-inline-block"
                      >
                        <div className="doctor_photo-wrap">
                          <img
                            src="/assets/6b22c8b3c847ce2ca2803229_6b22c88b922a73146ab0e272_doctor-sophia-bennett.webp"
                            loading="lazy"
                            alt="Dr. Sophia Bennett"
                            className="doctor_photo"
                          />
                          <p className="doctor_badge">Smile design</p>
                        </div>
                        <div className="doctor_body">
                          <h2 className="doctor_name">Dr. Sophia Bennett</h2>
                          <p className="doctor_role">Cosmetic dentist</p>
                          <p className="doctor_bio">
                            Veneers, bonding and whitening with a natural look.
                            Every smile is tried on before it is made.
                          </p>
                          <div className="doctor_meta">
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">9+</p>
                              <p className="doctor_meta-label">years</p>
                            </div>
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">900+</p>
                              <p className="doctor_meta-label">veneers</p>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="doctor_item w-dyn-item">
                      <a
                        href="/doctor/james-walker"
                        className="doctor_card w-inline-block"
                      >
                        <div className="doctor_photo-wrap">
                          <img
                            src="/assets/6b22c8b3c847ce2ca2803226_6b22c88b3368f6f3461217bf_doctor-james-walker.webp"
                            loading="lazy"
                            alt="Dr. James Walker"
                            className="doctor_photo"
                          />
                          <p className="doctor_badge">Kids from 3 years</p>
                        </div>
                        <div className="doctor_body">
                          <h2 className="doctor_name">Dr. James Walker</h2>
                          <p className="doctor_role">
                            General and family dentist
                          </p>
                          <p className="doctor_bio">
                            Check-ups, fillings and gentle care for the whole
                            family, with first visits that children actually
                            enjoy.
                          </p>
                          <div className="doctor_meta">
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">8+</p>
                              <p className="doctor_meta-label">years</p>
                            </div>
                            <div className="doctor_meta-item">
                              <p className="doctor_meta-value">4,500+</p>
                              <p className="doctor_meta-label">family visits</p>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_values">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-bottom">
              <div className="section-head">
                <div className="section-head_title">
                  <div className="eyebrow">
                    <span className="eyebrow_dot"></span>How we work
                  </div>
                  <h2 className="heading-style-h2">
                    One team, one{" "}
                    <span className="text-style-serif is-blue">calm</span>{" "}
                    standard
                  </h2>
                </div>
                <p className="section-head_text">
                  Every doctor follows the same rules, so your care feels the
                  same whoever you see.
                </p>
              </div>
              <div className="steps_grid">
                <div className="step-card">
                  <div className="step-card_number">IN</div>
                  <h3 className="step-card_title">Board certified</h3>
                  <p className="step-card_text">
                    Yearly courses in Delhi NCR, Boston, Zurich and Milan.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">3D</div>
                  <h3 className="step-card_title">Planned digitally</h3>
                  <p className="step-card_text">
                    Every case is planned on a 3D model you can see.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">1:1</div>
                  <h3 className="step-card_title">Same doctor</h3>
                  <p className="step-card_text">
                    One doctor leads your plan from start to finish.
                  </p>
                </div>
                <div className="step-card is-accent">
                  <div className="step-card_number">3</div>
                  <h3 className="step-card_title">Languages</h3>
                  <p className="step-card_text">
                    English, Spanish and Mandarin at every visit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="book" className="section_book">
        <div className="book_panel">
          <div className="book_glow"></div>
          <div className="px-[5%]">
            <div className="mx-auto w-full max-w-[80rem]">
              <div className="book_grid">
                <div>
                  <div className="eyebrow is-neon">
                    <span className="eyebrow_dot"></span>Book your visit
                  </div>
                  <h2 className="heading-style-h2 is-inverse">
                    Schedule your visit{" "}
                    <span className="text-style-serif is-neon">today</span>
                  </h2>
                  <p className="text-size-large is-on-dark is-spaced">
                    Pick a time that suits you. We will confirm by text within
                    15 minutes.
                  </p>
                  <div className="contact-list">
                    <a
                      href={phoneLink}
                      className="contact-item w-inline-block"
                    >
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecb058c158a739e5c6e3_contact-phone-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">{phone}</p>
                        <p className="contact-item_text">
                          Call, text or WhatsApp
                        </p>
                      </div>
                    </a>
                    <a href="/contact" className="contact-item w-inline-block">
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecb0feb6d2d09b967f76_contact-pin-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">
                          {address}
                        </p>
                        <p className="contact-item_text">
                          Call for directions before your visit
                        </p>
                      </div>
                    </a>
                    <div className="contact-item">
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecafdb51caa4215c6a5a_contact-clock-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">
                          Every day 8 am - 8 pm IST
                        </p>
                        <p className="contact-item_text">
                          Emergency visits the same day
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="book-form">
                  <h3 className="book-form_title">Book an appointment</h3>
                  <div className="book-form_form w-form">
                    <Booking />
                    <div className="form_success w-form-done">
                      <div>
                        Thank you! Your visit request is in. A real person from
                        the clinic will call or text you within 15 minutes to
                        confirm the time.
                      </div>
                    </div>
                    <div className="form_error w-form-fail">
                      <div>
                        We could not send your request. Please check your name
                        and phone, or call us at {phone}.
                      </div>
                    </div>
                  </div>
                  <p className="book-form_note">
                    Free cancellation up to 24 hours before your visit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
