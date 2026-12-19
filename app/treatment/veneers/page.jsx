
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = { title: "Veneers - Halo Dental treatment" };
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
                <h1 className="heading-style-h1 is-inverse">Veneers</h1>
                <p className="text-size-large is-on-dark">
                  A natural, bright smile in two visits.
                </p>
                <div className="detail-chips">
                  <div className="detail-chip">
                    <p className="detail-chip_label">Price</p>
                    <div className="detail-chip_row">
                      <p className="detail-chip_value">per tooth</p>
                      <p className="detail-chip_value">$950</p>
                    </div>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Duration</p>
                    <p className="detail-chip_value">2 visits in one week</p>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Warranty</p>
                    <p className="detail-chip_value">5-year warranty</p>
                  </div>
                </div>
              </div>
              <div className="detail-header_art">
                <div className="hero_glow is-detail"></div>
                <div className="hero_ring is-header"></div>
                <img
                  src="/assets/6b22e4b1fca6f5785aef97ca_6b22e4a12958ae58179022e9_treatment-veneers-v2.svg"
                  loading="lazy"
                  alt="Veneers"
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
                    <h2>Try your new smile before it is made</h2>
                    <p>
                      Veneers are thin porcelain shells bonded to the front of
                      your teeth. They change shape, colour and length while
                      keeping a natural look.
                    </p>
                    <h3>Step by step</h3>
                    <ul>
                      <li>Smile design with photos and a digital mock-up</li>
                      <li>
                        A trial smile in your mouth, so you can see and feel it
                      </li>
                      <li>Gentle preparation and a precise scan</li>
                      <li>Bonding of the final veneers a few days later</li>
                    </ul>
                    <h3>Caring for veneers</h3>
                    <p>
                      Brush and floss as usual and come for cleaning twice a
                      year. If you grind your teeth, we make a thin night guard
                      to protect them.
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
