
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Clear dental prices in dollars - Halo Dental clinic",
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
                <span className="eyebrow_dot"></span>Clear prices
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Know the price{" "}
                <span className="text-style-serif is-hero">before</span> the
                chair
              </h1>
              <p className="text-size-large is-on-dark">
                Every price includes consultation, materials and a written
                warranty. Your plan is fixed in writing before we start, with no
                hidden extras.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section_price-groups">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="price-groups_grid">
                <div className="price-list">
                  <h2 className="price-group_title">General care</h2>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">
                        Consultation and 3D scan
                      </p>
                      <p className="price-list_note">
                        Exam, photos, treatment plan
                      </p>
                    </div>
                    <p className="price-list_value">Free</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Professional cleaning</p>
                      <p className="price-list_note">
                        Scaling, Air Flow, polishing
                      </p>
                    </div>
                    <p className="price-list_value">$95</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Tooth-coloured filling</p>
                      <p className="price-list_note">3-year warranty</p>
                    </div>
                    <p className="price-list_value">
                      <span className="price-list_from">from</span>$150{" "}
                    </p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Root canal treatment</p>
                      <p className="price-list_note">
                        Under microscope, per canal
                      </p>
                    </div>
                    <p className="price-list_value">$350</p>
                  </div>
                  <div className="price-list_row is-last">
                    <div>
                      <p className="price-list_name">Kids check-up</p>
                      <p className="price-list_note">With fluoride varnish</p>
                    </div>
                    <p className="price-list_value">$75</p>
                  </div>
                </div>
                <div className="price-list">
                  <h2 className="price-group_title">Cosmetic</h2>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">In-clinic whitening</p>
                      <p className="price-list_note">
                        Up to 8 shades in 60 min
                      </p>
                    </div>
                    <p className="price-list_value">$450</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Porcelain veneer</p>
                      <p className="price-list_note">
                        Per tooth, mock-up included
                      </p>
                    </div>
                    <p className="price-list_value">$950</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Composite bonding</p>
                      <p className="price-list_note">Per tooth</p>
                    </div>
                    <p className="price-list_value">$250</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Digital smile design</p>
                      <p className="price-list_note">
                        Photos, video and mock-up
                      </p>
                    </div>
                    <p className="price-list_value">$150</p>
                  </div>
                  <div className="price-list_row is-last">
                    <div>
                      <p className="price-list_name">Take-home whitening kit</p>
                      <p className="price-list_note">Custom trays and gel</p>
                    </div>
                    <p className="price-list_value">$295</p>
                  </div>
                </div>
                <div className="price-list">
                  <h2 className="price-group_title">
                    Implants and orthodontics
                  </h2>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Dental implant + crown</p>
                      <p className="price-list_note">
                        Swiss implant, lifetime warranty
                      </p>
                    </div>
                    <p className="price-list_value">
                      <span className="price-list_from">from</span>$2,890{" "}
                    </p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Bone graft</p>
                      <p className="price-list_note">When bone volume is low</p>
                    </div>
                    <p className="price-list_value">$650</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">All-on-4 full arch</p>
                      <p className="price-list_note">Fixed teeth in one day</p>
                    </div>
                    <p className="price-list_value">$14,900</p>
                  </div>
                  <div className="price-list_row">
                    <div>
                      <p className="price-list_name">Clear aligners</p>
                      <p className="price-list_note">
                        Full treatment, both arches
                      </p>
                    </div>
                    <p className="price-list_value">
                      <span className="price-list_from">from</span>$3,900{" "}
                    </p>
                  </div>
                  <div className="price-list_row is-last">
                    <div>
                      <p className="price-list_name">Ceramic braces</p>
                      <p className="price-list_note">Both arches</p>
                    </div>
                    <p className="price-list_value">$4,200</p>
                  </div>
                </div>
                <div className="tourism-card">
                  <div className="eyebrow is-neon">
                    <span className="eyebrow_dot"></span>Coming from out of
                    town?
                  </div>
                  <h2 className="tourism-card_title">
                    Save up to 50% on{" "}
                    <span className="text-style-serif is-neon">implants</span>
                  </h2>
                  <p className="tourism-card_text">
                    Same Swiss implants and the same care, at fair Delhi NCR
                    prices. We help with the airport transfer and your hotel.
                  </p>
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
                  <div className="button-row">
                    <a
                      href="/dental-tourism"
                      className="button is-neon is-small"
                    >
                      Plan my trip
                      <span className="button_icon is-dark is-small">→</span>
                    </a>
                  </div>
                  <p className="tourism-card_note">
                    Average price of one implant with crown, 2026.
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
