
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = { title: "Dr. Emily Carter - Halo Dental doctor" };
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header">
        <div className="hero_bg-grid"></div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="doctor-hero_grid">
              <div className="doctor-hero_photo-wrap">
                <img
                  src="/assets/6b22c8b3c847ce2ca2803220_6b22c88b27e7a12b1aca50b0_doctor-emily-carter.webp"
                  loading="lazy"
                  alt="Dr. Emily Carter"
                  className="doctor-hero_photo"
                />
                <p className="doctor_badge">4.9 rating - 620 reviews</p>
              </div>
              <div className="page-header_content">
                <a href="/doctors" className="back-link">
                  ← All doctors
                </a>
                <h1 className="heading-style-h1 is-inverse">
                  Dr. Emily Carter
                </h1>
                <p className="doctor-hero_role">
                  Implantologist and clinic founder
                </p>
                <p className="text-size-large is-on-dark">
                  15 years and 3,000+ implants placed. Emily plans every case on
                  a 3D model and explains it in plain words before treatment
                  starts.
                </p>
                <div className="detail-chips">
                  <div className="detail-chip">
                    <p className="detail-chip_label">Experience</p>
                    <p className="detail-chip_value">15+</p>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Highlight</p>
                    <div className="detail-chip_row">
                      <p className="detail-chip_value">3,000+</p>
                      <p className="detail-chip_value">implants</p>
                    </div>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Languages</p>
                    <p className="detail-chip_value">EN - ES - ZH</p>
                  </div>
                </div>
                <div className="hero_cta">
                  <a href="/contact" className="button is-neon">
                    Book with this doctor
                    <span className="button_icon is-dark">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_detail">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="detail_grid">
                <div className="detail_rich-wrap">
                  <div className="rich-text w-richtext">
                    <h2>Implants planned to the millimetre</h2>
                    <p>
                      Emily opened Halo Dental in 2011 with one idea: patients
                      should understand their treatment as well as the doctor
                      does. Every implant case starts with a low-dose 3D X-ray
                      and a digital plan you can see on screen.
                    </p>
                    <h3>Education</h3>
                    <ul>
                      <li>Doctor of Dental Medicine, 2009</li>
                      <li>Implantology residency, Vienna, 2012</li>
                      <li>Yearly courses in guided surgery in Zurich</li>
                    </ul>
                    <h3>Approach</h3>
                    <p>
                      Calm, precise and honest. If you do not need an implant,
                      Emily will tell you, and she will always show you the
                      alternatives with their prices.
                    </p>
                  </div>
                </div>
                <div className="detail_aside">
                  <div className="aside-card">
                    <p className="aside-card_label">Treatments</p>
                    <h2 className="aside-card_title">What I treat</h2>
                    <div className="aside-list-wrap">
                      <div className="w-dyn-list">
                        <div role="list" className="w-dyn-items">
                          <div role="listitem" className="w-dyn-item">
                            <a
                              href="/treatment/dental-implants"
                              className="aside-link w-inline-block"
                            >
                              <p className="aside-link_text">Dental Implants</p>
                              <div>→</div>
                            </a>
                          </div>
                          <div role="listitem" className="w-dyn-item">
                            <a
                              href="/treatment/general-dentistry"
                              className="aside-link w-inline-block"
                            >
                              <p className="aside-link_text">
                                General Dentistry
                              </p>
                              <div>→</div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
