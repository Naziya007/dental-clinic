
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = {
  title:
    "Implants from out of town: how to plan a trip that works - Halo Dental",
};
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header is-article">
        <div className="hero_bg-grid"></div>
        <div className="px-[5%]">
          <div className="container-medium">
            <div className="article-header">
              <a href="/blog" className="back-link">
                ← All articles
              </a>
              <div className="article_meta is-header">
                <p className="article_category">Dental Tourism</p>
                <p className="article-header_meta">November 14, 2026</p>
                <p className="article-header_meta">6 min read</p>
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Implants from out of town: how to plan a trip that works
              </h1>
              <p className="text-size-large is-on-dark">
                How patients from Chicago, Boston and Toronto plan implant
                treatment in Delhi NCR: timelines, visits, costs and aftercare at
                home.
              </p>
              <div className="article-author">
                <p className="article-author_label">Written by</p>
                <p className="article-author_name">Dr. Emily Carter</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_article">
        <div className="px-[5%]">
          <div className="container-medium">
            <div className="article-cover_wrap">
              <img
                src="/assets/6b22b8b6cfdd1a88f15f7534_6b22b7a7b30c608860b11244_article-implants-abroad.webp"
                loading="lazy"
                alt="Implants from out of town: how to plan a trip that works"
                className="article-cover_img"
              />
            </div>
            <div className="padding-section-article">
              <div className="article_rich-wrap">
                <div className="rich-text w-richtext">
                  <p>
                    An implant usually takes two trips: one to place it and one,
                    three or four months later, to fit the crown. Planning well
                    makes both trips short and easy.
                  </p>
                  <h2>Start with a remote plan</h2>
                  <p>
                    Send us a recent panoramic X-ray or photos. Within two days
                    you get a draft plan and a price range from Dr. Carter.
                  </p>
                  <h2>Trip one: placement</h2>
                  <ul>
                    <li>Day 1: 3D X-ray and final plan</li>
                    <li>Day 2: implant placement, about 40 minutes</li>
                    <li>Day 3: quick check and you fly home</li>
                  </ul>
                  <h2>Trip two: the crown</h2>
                  <p>
                    Three or four days are enough to scan, try in and fit the
                    final crown. We help with transfers and a hotel near the
                    clinic.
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
