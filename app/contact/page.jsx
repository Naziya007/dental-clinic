
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Contact and book a visit - Halo Dental clinic",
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
                <span className="eyebrow_dot"></span>Contact
              </div>
              <h1 className="heading-style-h1 is-inverse">
                We reply in <span className="text-style-serif is-hero">15</span>{" "}
                minutes
              </h1>
              <p className="text-size-large is-on-dark">
                Call, text or WhatsApp us, or book online. A real person from
                the clinic answers every day from 8 am to 8 pm.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section_contact">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="contact_grid">
                <div className="contact_cards">
                  <a
                    href={phoneLink}
                    className="contact-card w-inline-block"
                  >
                    <div className="check-list_icon is-large-1">
                      <img
                        src="/assets/6b22ecb058c158a739e5c6f1_contact-phone-light.svg"
                        loading="lazy"
                        alt=""
                        className="icon-20"
                      />
                    </div>
                    <h2 className="contact-card_title">Call or message</h2>
                    <p className="contact-card_text">{phone}</p>
                    <p className="contact-card_note">Call, text or WhatsApp</p>
                  </a>
                  <a
                    href="mailto:hello@halodental.com"
                    className="contact-card w-inline-block"
                  >
                    <div className="check-list_icon is-large-1">
                      <img
                        src="/assets/6b22ecafc7e8778bd4d91348_contact-mail-light.svg"
                        loading="lazy"
                        alt=""
                        className="icon-20"
                      />
                    </div>
                    <h2 className="contact-card_title">Email</h2>
                    <p className="contact-card_text">hello@halodental.com</p>
                    <p className="contact-card_note">
                      For plans, X-rays and documents
                    </p>
                  </a>
                  <div className="contact-card">
                    <div className="check-list_icon is-large-1">
                      <img
                        src="/assets/6b22ecb07f523edf4e80fc1a_contact-pin-light.svg"
                        loading="lazy"
                        alt=""
                        className="icon-20"
                      />
                    </div>
                    <h2 className="contact-card_title">Visit the clinic</h2>
                    <p className="contact-card_text">
                      {address}
                    </p>
                    <p className="contact-card_note">
                      Call for directions before your visit
                    </p>
                  </div>
                  <div className="contact-card">
                    <div className="check-list_icon is-large-1">
                      <img
                        src="/assets/6b22ecafcdbb5e5126b73a9a_contact-clock-light.svg"
                        loading="lazy"
                        alt=""
                        className="icon-20"
                      />
                    </div>
                    <h2 className="contact-card_title">Opening hours</h2>
                    <p className="contact-card_text">Every day 8 am - 8 pm IST</p>
                    <p className="contact-card_note">
                      Emergency visits the same day
                    </p>
                  </div>
                </div>
                <div className="map-card">
                  <div className="map-card_grid"></div>
                  <div className="map-card_road is-one"></div>
                  <div className="map-card_road is-two"></div>
                  <div className="map-card_pin">
                    <div className="map-card_pin-dot"></div>
                  </div>
                  <div className="map-card_label">
                    <p className="map-card_title">Halo Dental Studio</p>
                    <p className="map-card_text">
                      {address}
                    </p>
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
                    <a
                      href="/contact"
                      aria-current="page"
                      className="contact-item w-inline-block w--current"
                    >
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
