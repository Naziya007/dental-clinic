
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = { title: "Clear Aligners - Halo Dental treatment" };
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
                <h1 className="heading-style-h1 is-inverse">Clear Aligners</h1>
                <p className="text-size-large is-on-dark">
                  Straight teeth without metal braces.
                </p>
                <div className="detail-chips">
                  <div className="detail-chip">
                    <p className="detail-chip_label">Price</p>
                    <div className="detail-chip_row">
                      <p className="detail-chip_value">from</p>
                      <p className="detail-chip_value">$3,900</p>
                    </div>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Duration</p>
                    <p className="detail-chip_value">6-18 months</p>
                  </div>
                  <div className="detail-chip">
                    <p className="detail-chip_label">Warranty</p>
                    <p className="detail-chip_value">
                      Free retainers for the first year
                    </p>
                  </div>
                </div>
              </div>
              <div className="detail-header_art">
                <div className="hero_glow is-detail"></div>
                <div className="hero_ring is-header"></div>
                <img
                  src="/assets/6b22b87c11c11c8c76573eb0_6b22b78a4c91b15c4a8a3321_treatment-aligner.svg"
                  loading="lazy"
                  alt="Clear Aligners"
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
                    <h2>See the final smile on day one</h2>
                    <p>
                      Clear aligners are thin, transparent trays that move your
                      teeth a little at a time. We plan the whole treatment on a
                      3D model, so you see the result before you start.
                    </p>
                    <h3>How it works</h3>
                    <ul>
                      <li>3D scan in three minutes, no messy moulds</li>
                      <li>
                        A digital plan with every movement and the total time
                      </li>
                      <li>A new set of aligners every one or two weeks</li>
                      <li>Short check-ins every six to eight weeks</li>
                    </ul>
                    <h3>Living with aligners</h3>
                    <p>
                      You wear them 22 hours a day and take them out to eat and
                      brush. Most people get used to them in a few days, and
                      nobody notices them in photos.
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
