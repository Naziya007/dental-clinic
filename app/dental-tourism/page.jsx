
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Dental care for out-of-town patients - Halo Dental Delhi NCR",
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
            src="/assets/6b22b78a6001719497428736_treatment-implant.svg"
            loading="lazy"
            alt=""
            className="page-header_tooth"
          />
        </div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="page-header_content">
              <div className="eyebrow is-neon">
                <span className="eyebrow_dot"></span>Dental tourism
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Delhi NCR care at{" "}
                <span className="text-style-serif is-hero">fair</span> prices
              </h1>
              <p className="text-size-large is-on-dark">
                Save up to 50% on implants and veneers compared with the
                Metro city average, with the same Swiss materials. We plan
                everything online, book your visits back to back and help with
                transfers and your hotel.
              </p>
              <div className="hero_cta">
                <a href="/contact" className="button is-neon">
                  Get a free plan<span className="button_icon is-dark">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_journey">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="section-head">
                <div className="section-head_title">
                  <div className="eyebrow">
                    <span className="eyebrow_dot"></span>Your trip
                  </div>
                  <h2 className="heading-style-h2">
                    From X-ray to new smile in{" "}
                    <span className="text-style-serif is-blue">four</span> steps
                  </h2>
                </div>
                <p className="section-head_text">
                  Most implant cases need two short trips. Veneers and whitening
                  are done in one week.
                </p>
              </div>
              <div className="steps_grid">
                <div className="step-card">
                  <div className="step-card_number">01</div>
                  <h3 className="step-card_title">Send your X-ray</h3>
                  <p className="step-card_text">
                    A recent panoramic X-ray or photos are enough for a first
                    plan.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">02</div>
                  <h3 className="step-card_title">Get a plan in 48 hours</h3>
                  <p className="step-card_text">
                    A written plan with prices, the number of visits and dates.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">03</div>
                  <h3 className="step-card_title">
                    Fly in, we handle the rest
                  </h3>
                  <p className="step-card_text">
                    Airport pick-up, a hotel 5 minutes away and visits back to
                    back.
                  </p>
                </div>
                <div className="step-card is-accent">
                  <div className="step-card_number">04</div>
                  <h3 className="step-card_title">Aftercare at home</h3>
                  <p className="step-card_text">
                    Video check-ins and a partner dentist network across India
                    and Canada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_included">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-bottom">
              <div className="prices_grid">
                <div className="included_content">
                  <div className="eyebrow">
                    <span className="eyebrow_dot"></span>Included in every plan
                  </div>
                  <h2 className="heading-style-h2">
                    No hidden{" "}
                    <span className="text-style-serif is-blue">extras</span>
                  </h2>
                  <div className="check-list">
                    <div className="check-list_item">
                      <div className="check-list_icon">✓</div>
                      <p className="check-list_text">
                        <strong className="text-strong">
                          Free remote plan
                        </strong>{" "}
                        from your X-ray, within 48 hours
                      </p>
                    </div>
                    <div className="check-list_item">
                      <div className="check-list_icon">✓</div>
                      <p className="check-list_text">
                        <strong className="text-strong">
                          Airport transfers
                        </strong>{" "}
                        both ways, in a private car
                      </p>
                    </div>
                    <div className="check-list_item">
                      <div className="check-list_icon">✓</div>
                      <p className="check-list_text">
                        <strong className="text-strong">
                          Partner hotel rates
                        </strong>{" "}
                        5 minutes from the clinic
                      </p>
                    </div>
                    <div className="check-list_item">
                      <div className="check-list_icon">✓</div>
                      <p className="check-list_text">
                        <strong className="text-strong">
                          Personal trip coordinator
                        </strong>{" "}
                        by text all trip long
                      </p>
                    </div>
                    <div className="check-list_item">
                      <div className="check-list_icon">✓</div>
                      <p className="check-list_text">
                        <strong className="text-strong">
                          Written warranty
                        </strong>{" "}
                        valid in our partner clinics
                      </p>
                    </div>
                  </div>
                </div>
                <div className="tourism-card">
                  <div className="eyebrow is-neon">
                    <span className="eyebrow_dot"></span>Price of one implant +
                    crown
                  </div>
                  <h2 className="tourism-card_title">
                    Save up to 50% on{" "}
                    <span className="text-style-serif is-neon">implants</span>
                  </h2>
                  <div className="compare">
                    <div className="compare_row">
                      <div>Metro city average</div>
                      <div className="compare_track">
                        <div className="compare_bar is-max"></div>
                      </div>
                      <div className="compare_value">$5,800</div>
                    </div>
                    <div className="compare_row">
                      <div>National average</div>
                      <div className="compare_track">
                        <div className="compare_bar is-high"></div>
                      </div>
                      <div className="compare_value">$4,800</div>
                    </div>
                    <div className="compare_row">
                      <div>Dental chains</div>
                      <div className="compare_track">
                        <div className="compare_bar is-mid"></div>
                      </div>
                      <div className="compare_value">$4,200</div>
                    </div>
                    <div className="compare_row is-us">
                      <div>Halo Dental</div>
                      <div className="compare_track">
                        <div className="compare_bar is-halo"></div>
                      </div>
                      <div className="compare_value is-neon">$2,890</div>
                    </div>
                  </div>
                  <p className="tourism-card_note">
                    Average prices, 2026. Flights not included.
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
