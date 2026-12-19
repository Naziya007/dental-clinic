
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = { title: "Whitening - Halo Dental treatment" };
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header">
        <div className="hero_bg-grid"></div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="detail-header_grid">
              <div className="page-header_content">
                <a href="/treatments" className="back-link">
                  ← All treatments
                </a>
                <h1 className="heading-style-h1 is-inverse">Whitening</h1>
                <p className="text-size-large is-on-dark">
                  Up to 8 shades lighter in 60 minutes.
                </p>
                <div className="detail-chips">
                  <div className="detail-chip">
                    <p className="detail-chip_label">Price</p>
                    <div className="detail-chip_row">
                      <p className="detail-chip_value w-dyn-bind-empty"></p>
                      <p className="detail-chip_value">$450</p>
                    </div>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Duration</p>
                    <p className="detail-chip_value">60 minutes</p>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Warranty</p>
                    <p className="detail-chip_value">Free touch-up kit</p>
                  </div>
                </div>
              </div>
              <div className="detail-header_art">
                <div className="hero_glow is-detail"></div>
                <div className="hero_ring is-header"></div>
                <img
                  src="/assets/6b22b87d11c11c8c76573ee1_6b22b78b4c91b15c4a8a3341_treatment-whitening.svg"
                  loading="lazy"
                  alt="Whitening"
                  className="detail-header_img"
                />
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
                    <h2>A brighter smile in one visit</h2>
                    <p>
                      We match your current shade on the VITA scale, protect
                      your gums and apply a professional gel activated by light.
                      You see the new shade before you leave.
                    </p>
                    <h3>What to expect</h3>
                    <ul>
                      <li>Shade check under clinic light and daylight</li>
                      <li>Cleaning first, so the result is even</li>
                      <li>Three short whitening rounds in about 60 minutes</li>
                      <li>A take-home kit to keep the result</li>
                    </ul>
                    <h3>Is it safe?</h3>
                    <p>
                      Yes. Professional whitening does not damage enamel. Some
                      people feel mild sensitivity for a day, which a
                      desensitising gel calms quickly.
                    </p>
                  </div>
                </div>
                <div className="detail_aside">
                  <div className="aside-card">
                    <p className="aside-card_label">Free first step</p>
                    <h2 className="aside-card_title">
                      Consultation and 3D scan
                    </h2>
                    <p className="aside-card_text">
                      See your plan and the full price before anything starts.
                      It takes about an hour.
                    </p>
                    <a href="/contact" className="button is-neon is-small">
                      Book a free visit
                      <span className="button_icon is-dark is-small">→</span>
                    </a>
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
