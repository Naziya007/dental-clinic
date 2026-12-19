
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = { title: "Dental treatments and prices - Halo Dental" };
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
                <span className="eyebrow_dot"></span>Treatments
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Care for <span className="text-style-serif is-hero">every</span>{" "}
                smile
              </h1>
              <p className="text-size-large is-on-dark">
                From a quick check-up to a full smile makeover. Every plan
                starts with a free 3D scan and a written price, so you know the
                total before we begin.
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
                  <div role="list" className="treatment_list w-dyn-items">
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/general-dentistry"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22ed5869d613cf1cb8d8dd_6b22ed28a2097ecd0d1856a2_treatment-general-v2.svg"
                            loading="lazy"
                            alt="General Dentistry"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">General Dentistry</h2>
                        <p className="treatment_text">
                          Check-ups, cleaning and fillings that last.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix">from</p>
                            <p className="treatment_price-value">$95</p>
                          </div>
                          <div className="arrow-circle">→</div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/dental-implants"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_tag">Most chosen</div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22b87c11c11c8c76573e99_6b22b78a6001719497428736_treatment-implant.svg"
                            loading="lazy"
                            alt="Dental Implants"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">Dental Implants</h2>
                        <p className="treatment_text">
                          Swiss implants with a lifetime warranty.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix">from</p>
                            <p className="treatment_price-value">$2,890</p>
                          </div>
                          <div className="arrow-circle">→</div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/clear-aligners"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22b87c11c11c8c76573eb0_6b22b78a4c91b15c4a8a3321_treatment-aligner.svg"
                            loading="lazy"
                            alt="Clear Aligners"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">Clear Aligners</h2>
                        <p className="treatment_text">
                          Straight teeth without metal braces.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix">from</p>
                            <p className="treatment_price-value">$3,900</p>
                          </div>
                          <div className="arrow-circle">→</div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/veneers"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22e4b1fca6f5785aef97ca_6b22e4a12958ae58179022e9_treatment-veneers-v2.svg"
                            loading="lazy"
                            alt="Veneers"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">Veneers</h2>
                        <p className="treatment_text">
                          A natural, bright smile in two visits.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix">per tooth</p>
                            <p className="treatment_price-value">$950</p>
                          </div>
                          <div className="arrow-circle">→</div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/whitening"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22b87d11c11c8c76573ee1_6b22b78b4c91b15c4a8a3341_treatment-whitening.svg"
                            loading="lazy"
                            alt="Whitening"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">Whitening</h2>
                        <p className="treatment_text">
                          Up to 8 shades lighter in 60 minutes.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix w-dyn-bind-empty"></p>
                            <p className="treatment_price-value">$450</p>
                          </div>
                          <div className="arrow-circle">→</div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="treatment_item w-dyn-item">
                      <a
                        href="/treatment/kids-and-prevention"
                        className="treatment_card w-inline-block"
                      >
                        <div className="treatment_card-bg"></div>
                        <div className="treatment_art">
                          <div className="treatment_art-light"></div>
                          <div className="treatment_art-glow"></div>
                          <img
                            src="/assets/6b22b87e11c11c8c76573eea_6b22b78a6555e7874131c702_treatment-shield.svg"
                            loading="lazy"
                            alt="Kids and Prevention"
                            className="treatment_art-img"
                          />
                        </div>
                        <h2 className="treatment_title">Kids and Prevention</h2>
                        <p className="treatment_text">
                          Sealants, fluoride and happy first visits.
                        </p>
                        <div className="treatment_foot">
                          <div className="treatment_price">
                            <p className="treatment_price-prefix">from</p>
                            <p className="treatment_price-value">$75</p>
                          </div>
                          <div className="arrow-circle">→</div>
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
      <section className="section_steps">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-bottom">
              <div className="section-head">
                <div className="section-head_title">
                  <div className="eyebrow">
                    <span className="eyebrow_dot"></span>How it works
                  </div>
                  <h2 className="heading-style-h2">
                    Your plan in{" "}
                    <span className="text-style-serif is-blue">four</span> calm
                    steps
                  </h2>
                </div>
                <p className="section-head_text">
                  No pressure and no surprises. You decide at every step, and
                  the price on your written plan does not change.
                </p>
              </div>
              <div className="steps_grid">
                <div className="step-card">
                  <div className="step-card_number">01</div>
                  <h3 className="step-card_title">Free consultation</h3>
                  <p className="step-card_text">
                    A calm talk, photos and a full check of every tooth and your
                    gums.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">02</div>
                  <h3 className="step-card_title">3D scan and X-ray</h3>
                  <p className="step-card_text">
                    A three-minute scan and a low-dose 3D X-ray when needed.
                  </p>
                </div>
                <div className="step-card">
                  <div className="step-card_number">03</div>
                  <h3 className="step-card_title">Written plan</h3>
                  <p className="step-card_text">
                    Every option with its price and timing, sorted by priority.
                  </p>
                </div>
                <div className="step-card is-accent">
                  <div className="step-card_number">04</div>
                  <h3 className="step-card_title">Gentle treatment</h3>
                  <p className="step-card_text">
                    The same doctor from the first visit to the last, with a
                    written warranty.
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
